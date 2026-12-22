import Bike from "../models/Bike.js";
import fileService from "../services/fileService.js";

class BikeController {
  async GetAll(req, res) {
    try {
      const bikes = await Bike.find();
      res.status(200).json(bikes);
    } catch (err) {
      res.status(404).json("Ошибка при получении велосипедов: " + err);
    }
  }

  async GetOne(req, res) {
    try {
      const { id } = req.params;
      const bike = await Bike.findById(id);
      if (!bike) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }
      res.status(200).json(bike);
    } catch (err) {
      res.status(404).json("Ошибка при получении велосипеда: " + err);
    }
  }

  async Create(req, res) {
    try {
      let filesPath  =  [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];
        for (const file of files){
          const checkFile = await fileService.saveFile(file);
          if(!checkFile){
            return res.send("Ошибка при добавления файла", file)
          }
          filesPath.push(checkFile)
        }
        
      }

      const { model, type, pricePerHour, status } = req.body;

      const bike = await Bike.create({
        model,
        type,
        pricePerHour,
        status: status || "available",
        image: imagePath,
        userId: req.user._id,
      });

      res.status(200).json(bike);
    } catch (err) {
      res.status(400).json("Ошибка при создании велосипеда: " + err);
    }
  }

  async Edit(req, res) {
    try {
      const { id } = req.params;
      const { model, type, pricePerHour, status, image } = req.body;


      const bike = await Bike.findByIdAndUpdate(
        id,
        { model, type, pricePerHour, status, image: imagePath },
        { new: true }
      );

      if (!bike) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }

      res.status(200).json(bike);
    } catch (err) {
      res.status(400).json("Ошибка при изменении велосипеда: " + err);
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;
      const bikeDelete = await Bike.findByIdAndDelete(id);
      if (!bikeDelete) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }
      res.status(200).json({ message: "Велосипед успешно удален" });
    } catch (error) {
      res.status(500).json("Ошибка при удалении велосипеда: " + error);
    }
  }
}

export default new BikeController();