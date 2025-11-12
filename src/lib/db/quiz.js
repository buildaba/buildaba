import { supabase } from '../supabase'

export async function saveQuizResponses(userId, responses) {
  const { data, error} = await supabase
    .from('quiz_responses')
    .upsert({
      user_id: userId,
      state: responses.state || null,
      business_stage: responses.businessStage,
      hours_per_week: responses.hoursPerWeek,
      budget: responses.budget,
      income_goal: responses.incomeGoal,
      experience_level: responses.experienceLevel,
      constraints: responses.constraints || [],
      challenges: responses.challenges || [],
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id'
    })
    .select()
    .single()

  if (error) {
    console.error('Error saving quiz responses:', error)
    throw error
  }

  return data
}

export async function getQuizResponses(userId) {
  const { data, error } = await supabase
    .from('quiz_responses')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching quiz responses:', error)
    throw error
  }

  return data
}

export async function saveTrackScores(userId, scores) {
  const { data, error } = await supabase
    .from('track_scores')
    .upsert({
      user_id: userId,
      top_track: scores.topTrack,
      second_track: scores.secondTrack,
      third_track: scores.thirdTrack,
      scores: scores.allScores || {},
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id'
    })
    .select()
    .single()

  if (error) {
    console.error('Error saving track scores:', error)
    throw error
  }

  return data
}

export async function getTrackScores(userId) {
  const { data, error } = await supabase
    .from('track_scores')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching track scores:', error)
    throw error
  }

  return data
}

export async function saveProgress(userId, progress) {
  const { data, error} = await supabase
    .from('progress_states')
    .upsert({
      user_id: userId,
      completed_milestones: progress.completedMilestones || [],
      progress_percentage: progress.progressPercentage || 0,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'user_id'
    })
    .select()
    .single()

  if (error) {
    console.error('Error saving progress:', error)
    throw error
  }

  return data
}

export async function getProgress(userId) {
  const { data, error } = await supabase
    .from('progress_states')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching progress:', error)
    throw error
  }

  return data
}
