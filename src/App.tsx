import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { MainLayout } from '@/components/layout/MainLayout';
import Home from '@/pages/Home';
import Blog from '@/pages/Blog';
import BlogDetail from '@/pages/BlogDetail';
import Community from '@/pages/Community';
import CommunityDetail from '@/pages/CommunityDetail';
import Learn from '@/pages/Learn';
import LearnDetail from '@/pages/LearnDetail';
import Orders from '@/pages/Orders';
import OrderDetail from '@/pages/OrderDetail';
import SourceMarket from '@/pages/SourceMarket';
import SourceDetail from '@/pages/SourceDetail';
import SuperMember from '@/pages/SuperMember';
import SuperMemberDetail from '@/pages/SuperMemberDetail';
import FriendLink from '@/pages/FriendLink';
import About from '@/pages/About';
import Login from '@/pages/Login';
import Profile from '@/pages/Profile';
import NotFound from '@/pages/NotFound';
import Admin from '@/pages/Admin';

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/:id" element={<CommunityDetail />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<LearnDetail />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/source" element={<SourceMarket />} />
          <Route path="/source/:id" element={<SourceDetail />} />
          <Route path="/super-member" element={<SuperMember />} />
          <Route path="/super-member/detail" element={<SuperMemberDetail />} />
          <Route path="/friend-link" element={<FriendLink />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}
