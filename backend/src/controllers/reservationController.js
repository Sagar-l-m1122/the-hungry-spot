import Reservation from '../models/Reservation.js';

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
export const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a reservation
// @route   POST /api/reservations
// @access  Public
export const createReservation = async (req, res) => {
  const { name, mobile, guests, date, time, request } = req.body;

  try {
    const reservation = new Reservation({
      name,
      mobile,
      guests,
      date,
      time,
      request,
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update reservation status (approve/cancel)
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin
export const updateReservationStatus = async (req, res) => {
  const { status } = req.body; // pending, approved, cancelled

  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      reservation.status = status;
      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a reservation record
// @route   DELETE /api/reservations/:id
// @access  Private/Admin
export const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      await Reservation.deleteOne({ _id: req.params.id });
      res.json({ message: 'Reservation removed' });
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
