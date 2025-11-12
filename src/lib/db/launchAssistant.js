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
  
  if (!currentSteps.includes(stepId)) {
    const newSteps = [...currentSteps, stepId]
    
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
  
  return profile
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
