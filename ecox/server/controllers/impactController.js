import { dbStore } from '../config/store.js';

export const getImpact = (req, res) => {
  try {
    const impact = dbStore.getImpact();
    res.json({
      success: true,
      data: impact
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateImpact = (req, res) => {
  try {
    const { co2Kg, wasteKg, productsCount } = req.body;
    const updated = dbStore.recordImpact({
      co2Kg: Number(co2Kg) || 10,
      wasteKg: Number(wasteKg) || 2,
      productsCount: Number(productsCount) || 1
    });
    res.json({
      success: true,
      data: updated
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
