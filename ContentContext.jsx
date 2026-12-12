import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultProfile, defaultSkills } from '../data/profileData'
import { defaultProjects } from '../data/projectsData'
import { fetchProfile, fetchSkills, fetchProjects } from '../firebase/firestore'

const ContentContext = createContext({
  profile: defaultProfile,
  skills: defaultSkills,
  projects: defaultProjects,
  loading: false,
  reload: () => {},
})

/**
 * Loads public portfolio content (profile, skills, projects) once and shares it
 * app-wide. Falls back to the local defaults in src/data so the UI always has
 * content, even before Firebase is configured.
 */
export function ContentProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile)
  const [skills, setSkills] = useState(defaultSkills)
  const [projects, setProjects] = useState(defaultProjects)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true)

    Promise.all([fetchProfile(), fetchSkills(), fetchProjects()])
      .then(([p, s, pr]) => {
        if (cancelled) return
        setProfile(p)
        setSkills(s)
        setProjects(pr)
      })
      .catch((err) => {
        console.warn('[portfolio] Failed to load content, using defaults:', err?.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const reload = () => {
    Promise.all([fetchProfile(), fetchSkills(), fetchProjects()])
      .then(([p, s, pr]) => {
        setProfile(p)
        setSkills(s)
        setProjects(pr)
      })
      .catch(() => {})
  }

  const value = useMemo(
    () => ({ profile, skills, projects, loading, reload }),
    [profile, skills, projects, loading],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}

// react-refresh/only-export-components: this file exports a context for provider/consumer pattern
export { ContentContext }