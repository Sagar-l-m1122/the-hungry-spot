import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    code: {
      type: String,
      trim: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    badge: {
      type: String,
      default: 'Combo Offer',
    },
    items: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Offer = mongoose.model('Offer', offerSchema);
export default Offer;
