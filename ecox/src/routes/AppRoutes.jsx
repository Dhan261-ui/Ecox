import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { Home } from '../pages/Home';
import { Marketplace } from '../pages/Marketplace';
import { ProductDetails } from '../pages/ProductDetails';
import { AIRecommendation } from '../pages/AIRecommendation';
import { ImpactDashboard } from '../pages/ImpactDashboard';
import { UserDashboard } from '../pages/UserDashboard';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { ForgotPassword } from '../pages/ForgotPassword';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="recommend" element={<AIRecommendation />} />
        <Route path="impact" element={<ImpactDashboard />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};
