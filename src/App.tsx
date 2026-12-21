// Temporary: every path shows the dev playground so the Header's links and active
// state can be tested. Real routes + Layout replace this in Step 8.
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Playground from './dev/Playground'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Playground />} />
      </Routes>
    </BrowserRouter>
  )
}
