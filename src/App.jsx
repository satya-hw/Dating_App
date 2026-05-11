import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login  from "./pages/Login";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ChatList from "./pages/ChatList";
import ChatWindow from "./pages/ChatWindow";
import Subscription from "./pages/Subscription";
import Payment from "./pages/Payment";
import Call from "./pages/Call";
import VideoCall from "./pages/VideoCall";
import FaceCapture from "./pages/FaceCapture";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/chats" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow />} />
        <Route path="/subscription" element={<Subscription/>} />
        <Route path="/payment" element={<Payment/>} />
        <Route path="/call" element={<Call />} />
        <Route path="/video-call" element={<VideoCall />} />
        <Route path="/face-capture" element={<FaceCapture />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;