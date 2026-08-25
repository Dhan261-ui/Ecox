import { dbStore } from '../config/store.js';

export const createOrder = (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod, ecoPointsRedeemed } = req.body;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one item' });
    }

    const userId = req.user ? req.user.id : (req.body.userId || 'usr_001');

    const newOrder = dbStore.createOrder({
      userId,
      items,
      totalAmount,
      shippingAddress: shippingAddress || '123 Green Earth Way, EcoCity, EC 90210',
      paymentMethod: paymentMethod || 'Razorpay (Online)',
      ecoPointsRedeemed: ecoPointsRedeemed || 0,
      ecoPointsEarned: Math.round(totalAmount * 0.1),
      status: 'Processing',
      razorpayPaymentId: `pay_${Date.now()}`
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! EcoPoints credited to your account.',
      data: newOrder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrders = (req, res) => {
  try {
    const userId = req.user ? req.user.id : (req.query.userId || 'usr_001');
    const orders = dbStore.getUserOrders(userId);
    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
