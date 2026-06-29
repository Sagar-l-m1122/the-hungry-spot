import Offer from '../models/Offer.js';

// @desc    Get all active/all offers
// @route   GET /api/offers
// @access  Public
export const getOffers = async (req, res) => {
  try {
    const offers = await Offer.find({});
    res.json(offers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an offer
// @route   POST /api/offers
// @access  Private/Admin
export const createOffer = async (req, res) => {
  const { title, description, price, originalPrice, code, active, badge, items } = req.body;

  try {
    const offer = new Offer({
      title,
      description,
      price,
      originalPrice,
      code,
      active: active !== undefined ? active : true,
      badge,
      items,
    });

    const createdOffer = await offer.save();
    res.status(201).json(createdOffer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update an offer
// @route   PUT /api/offers/:id
// @access  Private/Admin
export const updateOffer = async (req, res) => {
  const { title, description, price, originalPrice, code, active, badge, items } = req.body;

  try {
    const offer = await Offer.findById(req.params.id);

    if (offer) {
      offer.title = title || offer.title;
      offer.description = description || offer.description;
      offer.price = price !== undefined ? price : offer.price;
      offer.originalPrice = originalPrice !== undefined ? originalPrice : offer.originalPrice;
      offer.code = code !== undefined ? code : offer.code;
      offer.active = active !== undefined ? active : offer.active;
      offer.badge = badge || offer.badge;
      offer.items = items || offer.items;

      const updatedOffer = await offer.save();
      res.json(updatedOffer);
    } else {
      res.status(404).json({ message: 'Offer not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete an offer
// @route   DELETE /api/offers/:id
// @access  Private/Admin
export const deleteOffer = async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (offer) {
      await Offer.deleteOne({ _id: req.params.id });
      res.json({ message: 'Offer removed' });
    } else {
      res.status(404).json({ message: 'Offer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
