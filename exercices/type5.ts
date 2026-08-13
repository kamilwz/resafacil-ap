import { Request, Response } from "express";

export async function createBooking(req: Request, res: Response) {
  try {
    const { userId, roomId, startDate, endDate } = req.body;

    if (!userId || !roomId || !startDate || !endDate) {
      return res.status(400).json({
        message: "Tous les champs sont obligatoires",
      });
    }

    // Simulation de création d'une réservation
    const booking = {
      id: Date.now(),
      userId,
      roomId,
      startDate,
      endDate,
      status: "CONFIRMED",
    };

    return res.status(201).json({
      message: "Réservation créée avec succès",
      booking,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Erreur lors de la création de la réservation",
    });
  }
}