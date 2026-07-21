export const getEvents = (req, res) => {
  try {
    // Lista vacía inicial requerida por la consigna
    res.status(200).json({
      status: 'success',
      payload: []
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};