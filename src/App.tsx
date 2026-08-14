import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CustomCursor } from './components/atoms/CustomCursor'
import { MoonLogoLoader } from './components/organisms/MoonLogoLoader'
import { AppRouter } from './router'

const loaderRoutePaths = new Set(['/photography', '/videography'])

function App() {
  const { pathname } = useLocation()
  const [hasCompletedInitialLoader, setHasCompletedInitialLoader] =
    useState(false)
  const shouldShowLoader =
    !hasCompletedInitialLoader || loaderRoutePaths.has(pathname)
  const handleLoaderComplete = useCallback(() => {
    setHasCompletedInitialLoader(true)
  }, [])

  return (
    <>
      <CustomCursor />
      {shouldShowLoader ? (
        <MoonLogoLoader key={pathname} onComplete={handleLoaderComplete} />
      ) : null}
      <AppRouter />
    </>
  )
}

export default App
