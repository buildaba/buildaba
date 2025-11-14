import { supabase } from '../supabase'
import { tracks } from '../../data/tracks'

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
      scores: { allTracks: scores.allTracks || [] },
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

  // Compatibility layer: transform legacy data format to new format
  if (data && data.scores) {
    // Check if this is legacy format (has allScores object instead of allTracks array)
    if (data.scores.allScores && !data.scores.allTracks) {
      console.log('Converting legacy track scores format')
      
      // Build allTracks array from legacy allScores object
      const trackCodeToData = {}
      tracks.forEach(track => {
        trackCodeToData[track.code] = { ...track }
      })

      const allTracks = Object.entries(data.scores.allScores)
        .sort(([, a], [, b]) => b - a)
        .map(([code, score]) => ({
          ...trackCodeToData[code],
          score
        }))

      data.scores = { allTracks }
    }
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

// Calculate practice model scores from quiz answers
function calculateScores(quizData) {
  const scores = { PC: 0, EDU: 0, OBM: 0, TH: 0, SUP: 0, AS: 0 }
  
  if (quizData && typeof quizData === 'object' && quizData.answers) {
    const answers = quizData.answers
    
    Object.keys(answers).forEach(questionId => {
      const answer = answers[questionId]
      
      if (answer && answer.scores) {
        Object.entries(answer.scores).forEach(([track, points]) => {
          scores[track] = (scores[track] || 0) + points
        })
      }
      
      let items = []
      if (Array.isArray(answer)) {
        items = answer
      } else if (answer && typeof answer === 'object' && !answer.scores) {
        items = Object.values(answer)
      }
      
      items.forEach(item => {
        if (!item) return
        
        if (item.impacts) {
          Object.entries(item.impacts).forEach(([track, points]) => {
            scores[track] = (scores[track] || 0) + points
          })
        }
        if (item.boosts) {
          Object.entries(item.boosts).forEach(([track, points]) => {
            scores[track] = (scores[track] || 0) + points
          })
        }
      })
    })
  }

  const trackCodeToData = {}
  tracks.forEach(track => {
    trackCodeToData[track.code] = {
      ...track,
    }
  })

  const allTracks = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([code, score]) => ({
      ...trackCodeToData[code],
      score
    }))

  return {
    topTrack: allTracks[0]?.name || null,
    secondTrack: allTracks[1]?.name || null,
    thirdTrack: allTracks[2]?.name || null,
    allTracks
  }
}

// Save quiz data from localStorage to database after signup
export async function saveQuizDataToDatabase(userId) {
  try {
    // Guard against server-side execution where localStorage is undefined
    if (typeof window === 'undefined' || !window.localStorage) {
      console.log('localStorage not available (server-side execution)')
      return
    }

    const quizDataRaw = localStorage.getItem('quizAnswers')
    if (!quizDataRaw) {
      console.log('No quiz data found in localStorage')
      return
    }

    const quizData = JSON.parse(quizDataRaw)
    console.log('Saving quiz data for user:', userId)

    if (quizData.answers && typeof quizData.answers === 'object') {
      const answers = quizData.answers

      const normalizeMultiSelect = (answer) => {
        if (!answer) return []
        if (Array.isArray(answer)) return answer
        if (typeof answer === 'object') return Object.values(answer)
        return []
      }

      const quizResponses = {
        user_id: userId,
        state: answers['1']?.value || null,
        business_stage: answers['2']?.value || null,
        hours_per_week: answers['3']?.value || null,
        budget: answers['4']?.value || null,
        income_goal: answers['5']?.value || null,
        constraints: normalizeMultiSelect(answers['6']),
        challenges: normalizeMultiSelect(answers['7']),
        experience_level: answers['8']?.value || null,
        updated_at: new Date().toISOString()
      }

      const { error: quizError } = await supabase
        .from('quiz_responses')
        .upsert(quizResponses, { onConflict: 'user_id' })

      if (quizError) {
        console.error('Error saving quiz responses:', quizError)
      } else {
        console.log('Quiz responses saved successfully')
      }
    }

    const scoreData = calculateScores(quizData)
    
    const trackScores = {
      user_id: userId,
      top_track: scoreData.topTrack,
      second_track: scoreData.secondTrack,
      third_track: scoreData.thirdTrack,
      scores: { allTracks: scoreData.allTracks },
      updated_at: new Date().toISOString()
    }

    const { error: scoresError } = await supabase
      .from('track_scores')
      .upsert(trackScores, { onConflict: 'user_id' })

    if (scoresError) {
      console.error('Error saving track scores:', scoresError)
    } else {
      console.log('Track scores saved successfully')
    }

    const progressState = {
      user_id: userId,
      completed_milestones: ['assessment_completed'],
      progress_percentage: 30,
      updated_at: new Date().toISOString()
    }

    const { error: progressError } = await supabase
      .from('progress_states')
      .upsert(progressState, { onConflict: 'user_id' })

    if (progressError) {
      console.error('Error creating progress state:', progressError)
    } else {
      console.log('Progress state created successfully')
    }

    localStorage.removeItem('quizAnswers')
    console.log('Quiz data saved and cleared from localStorage')
  } catch (error) {
    console.error('Error in saveQuizDataToDatabase:', error)
    throw error
  }
}
