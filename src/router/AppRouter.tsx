import { Route, Routes } from 'react-router-dom'
import { routes } from './routes'

export function AppRouter() {
  return (
    <Routes>
      {routes.map(({ path, Component }) => (
        <Route key={path} element={<Component />} path={path} />
      ))}
    </Routes>
  )
}
