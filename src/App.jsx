import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout.jsx'
import ContractTutorial from './pages/ContractTutorial.jsx'
import PointsExchange from './pages/PointsExchange.jsx'
import NewbieGuide from './pages/NewbieGuide.jsx'
import Airdrop from './pages/Airdrop.jsx'
import UserProfile from './pages/UserProfile.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to="contract-tutorial" replace />} />
        <Route path="contract-tutorial" element={<ContractTutorial />} />
        <Route path="points-exchange" element={<PointsExchange />} />
        <Route path="newbie-guide" element={<NewbieGuide />} />
        <Route path="airdrop" element={<Airdrop />} />
        <Route path="user-profile" element={<UserProfile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
