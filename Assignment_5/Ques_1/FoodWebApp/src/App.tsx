import { Navigate, Route, Routes } from "react-router"
import SigninPage from "./pages/SigninPage"
import SignupPage from "./pages/SignupPage"
import HomePage from "./pages/HomePage"
import FoodMenuPage from "./pages/FoodMenuPage"
import CartPage from "./pages/CartPage"
import OrdersPage from "./pages/OrdersPage"
import ProfilePage from "./pages/ProfilePage"
import { ToastContainer } from "react-toastify"
import { createContext, useState, type SetStateAction } from "react"

type LoginStatusContextType = { userLoginStatus: boolean, setUserLoginStatus: React.Dispatch<SetStateAction<boolean>> }
export const LoginStatusContext = createContext<LoginStatusContextType | undefined>(undefined)

function App() {
  const [userLoginStatus, setUserLoginStatus] = useState<boolean>(false)
  return (
    <div>
      <LoginStatusContext value={{ userLoginStatus, setUserLoginStatus }}>
        <Routes>
          <Route path="/*" element={<SigninPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/home" element={userLoginStatus ? <HomePage /> : <Navigate to='/' />} >
            <Route path="" element={<FoodMenuPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </LoginStatusContext>

      <ToastContainer />
    </div>
  )
}

export default App
