import { supabase } from '../supabase'

export async function getComplianceContent(state, category = null) {
  let query = supabase
    .from('compliance_content')
    .select('*')
    .eq('state', state)
    .eq('status', 'active')
    .order('content_version', { ascending: false })
  
  if (category) {
    query = query.eq('category', category).limit(1).single()
  }
  
  const { data, error } = await query
  
  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching compliance content:', error)
    throw error
  }
  
  return data
}

export async function getPracticeSetupProfile(userId) {
  const { data, error } = await supabase
    .from('practice_setup_profile')
    .select('*')
    .eq('user_id', userId)
    .single()
  
  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching practice setup profile:', error)
    throw error
  }
  
  return data
}

export async function savePracticeSetupProfile(userId, profileData) {
  const { data, error } = await supabase
    .from('practice_setup_profile')
    .upsert({
      user_id: userId,
      ...profileData,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id'
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error saving practice setup profile:', error)
    throw error
  }
  
  return data
}

export async function updateCompletedSteps(userId, stepId) {
  const profile = await getPracticeSetupProfile(userId)
  const currentSteps = profile?.completed_steps || []
  
  const newSteps = currentSteps.includes(stepId)
    ? currentSteps.filter(id => id !== stepId)
    : [...currentSteps, stepId]
  
  const { data, error } = await supabase
    .from('practice_setup_profile')
    .upsert({
      user_id: userId,
      completed_steps: newSteps,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id'
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error updating completed steps:', error)
    throw error
  }
  
  return data
}

export async function trackAffiliateClick(userId, affiliateType, provider) {
  const { data, error } = await supabase
    .from('affiliate_tracking')
    .insert({
      user_id: userId || null,
      affiliate_type: affiliateType,
      provider: provider,
      clicked_at: new Date().toISOString()
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error tracking affiliate click:', error)
    throw error
  }
  
  return data
}

export async function markAffiliateConversion(trackingId, commissionValue = null) {
  const { data, error } = await supabase
    .from('affiliate_tracking')
    .update({
      converted: true,
      conversion_date: new Date().toISOString(),
      commission_value: commissionValue
    })
    .eq('id', trackingId)
    .select()
    .single()
  
  if (error) {
    console.error('Error marking affiliate conversion:', error)
    throw error
  }
  
  return data
}

export async function getAllComplianceCategories(state) {
  const { data, error } = await supabase
    .from('compliance_content')
    .select('category, title, last_verified_date')
    .eq('state', state)
    .eq('status', 'active')
    .order('category')
  
  if (error) {
    console.error('Error fetching compliance categories:', error)
    throw error
  }
  
  return data
}

// ============================================
// Hierarchical Compliance System Functions
// ============================================

export async function getSystemContent(state, system, userTier = 'free') {
  let query = supabase
    .from('compliance_content')
    .select('*')
    .eq('state', state)
    .eq('system', system)
    .eq('status', 'active')
  
  // Enforce tier-based access control
  if (userTier !== 'paid') {
    query = query.eq('tier_requirement', 'free')
  }
  
  const { data, error } = await query
    .order('section')
    .order('display_order')
  
  if (error) {
    console.error(`Error fetching ${system} content:`, error)
    throw error
  }
  
  return data
}

export async function getSectionContent(state, system, section, userTier = 'free') {
  // First check if this section requires paid tier
  const { data: sectionInfo, error: checkError } = await supabase
    .from('compliance_content')
    .select('tier_requirement')
    .eq('state', state)
    .eq('system', system)
    .eq('section', section)
    .eq('status', 'active')
    .limit(1)
    .single()
  
  if (checkError && checkError.code !== 'PGRST116') {
    console.error(`Error checking section ${section} tier:`, checkError)
    throw checkError
  }
  
  // If section requires paid tier and user is not paid, deny access
  if (sectionInfo?.tier_requirement === 'paid' && userTier !== 'paid') {
    console.warn(`Access denied: Section ${section} requires paid tier`)
    return []
  }
  
  const { data, error } = await supabase
    .from('compliance_content')
    .select('*')
    .eq('state', state)
    .eq('system', system)
    .eq('section', section)
    .eq('status', 'active')
    .order('display_order')
  
  if (error) {
    console.error(`Error fetching section ${section} content:`, error)
    throw error
  }
  
  return data
}

export async function getSystemSections(state, system) {
  const { data, error } = await supabase
    .from('compliance_content')
    .select('section, tier_requirement')
    .eq('state', state)
    .eq('system', system)
    .eq('status', 'active')
    .order('display_order')
  
  if (error) {
    console.error(`Error fetching ${system} sections:`, error)
    throw error
  }
  
  // Get unique sections with their tier requirements
  const uniqueSections = {}
  data.forEach(item => {
    if (!uniqueSections[item.section]) {
      uniqueSections[item.section] = item.tier_requirement
    }
  })
  
  return Object.keys(uniqueSections).map(section => ({
    section,
    tier_requirement: uniqueSections[section]
  }))
}

export async function getSystemProgress(userId, state, system, userTier = 'free') {
  const setupProfile = await getPracticeSetupProfile(userId)
  const completedSteps = setupProfile?.completed_steps || []
  
  // Only get content user has access to
  const systemContent = await getSystemContent(state, system, userTier)
  
  let totalSteps = 0
  let completedCount = 0
  
  systemContent.forEach(category => {
    if (category.content_json?.steps) {
      const steps = category.content_json.steps
      totalSteps += steps.length
      completedCount += steps.filter(step => completedSteps.includes(step.id)).length
    }
  })
  
  return {
    total: totalSteps,
    completed: completedCount,
    percent: totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0
  }
}

export async function getSectionProgress(userId, state, system, section, userTier = 'free') {
  const setupProfile = await getPracticeSetupProfile(userId)
  const completedSteps = setupProfile?.completed_steps || []
  
  // Only get content user has access to
  const sectionContent = await getSectionContent(state, system, section, userTier)
  
  let totalSteps = 0
  let completedCount = 0
  
  sectionContent.forEach(category => {
    if (category.content_json?.steps) {
      const steps = category.content_json.steps
      totalSteps += steps.length
      completedCount += steps.filter(step => completedSteps.includes(step.id)).length
    }
  })
  
  return {
    total: totalSteps,
    completed: completedCount,
    percent: totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0
  }
}
