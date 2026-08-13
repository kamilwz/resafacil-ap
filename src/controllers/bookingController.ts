import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function createBooking(req: Request, res: Response) {
  try {
    const { userId, roomId, startDate, endDate } = req.body;

    // Vérifier que tous les champs sont présents
    if (!userId || !roomId || !startDate || !endDate) {
      return res.status(400).json({
        message: "Tous les champs sont obligatoires",
      });
    }

    // Créer réellement la réservation dans PostgreSQL
    const booking = await prisma.booking.create({
      data: {
        userId,
        roomId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    return res.status(201).json({
      message: "Réservation créée avec succès",
      booking,
    });
  } catch (error) {
    console.error("Erreur création réservation :", error);

    return res.status(500).json({
      message: "Erreur lors de la création de la réservation",
    });
  }
}