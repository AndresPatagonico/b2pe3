import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  capacity: { type: Number, required: true },
  price: { type: Number, default: 0 }
});

export const EventModel = mongoose.model('Events', eventSchema);