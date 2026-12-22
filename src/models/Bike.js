import mongoose from "mongoose";

const bikeSchema = new mongoose.Schema({
  model: {
    type: String,
    required: [true, "Название модели не может быть пустым"],
    trim: true,
  },
  type: {
    type: String,
    required: [true, "Тип велосипеда не может быть пустым"],
    trim: true,
  },
  pricePerHour: {
    type: Number,
    required: [true, "Цена за час не может быть пустой"],
    min: 0,
  },
  image: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    enum: ["available", "rented", "maintenance"],
    default: "available",
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Bike", bikeSchema);