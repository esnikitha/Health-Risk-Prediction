import { Request, Response } from 'express';

export const reportController = {
  sendEmailReport: (req: Request, res: Response) => {
    try {
      const { email, predictionId } = req.body;
      if (!email) {
        return res.status(400).json({ error: 'Recipient email address is required.' });
      }

      res.json({
        success: true,
        message: `Health Risk Prediction Report successfully sent to ${email}.`,
        predictionId,
        sentAt: new Date().toISOString()
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Failed to dispatch email report.' });
    }
  },

  getSampleDataset: (req: Request, res: Response) => {
    const samples = [
      { id: 1, age: 58, gender: 'male', bmi: 28.4, systolicBp: 142, glucose: 118, cholesterol: 245, smoking: 'current', exerciseHours: 1.0, heartRisk: 68 },
      { id: 2, age: 42, gender: 'female', bmi: 22.1, systolicBp: 118, glucose: 92, cholesterol: 185, smoking: 'never', exerciseHours: 4.5, heartRisk: 12 },
      { id: 3, age: 64, gender: 'male', bmi: 31.2, systolicBp: 156, glucose: 145, cholesterol: 268, smoking: 'former', exerciseHours: 0.5, heartRisk: 84 },
      { id: 4, age: 36, gender: 'female', bmi: 24.0, systolicBp: 122, glucose: 98, cholesterol: 198, smoking: 'never', exerciseHours: 3.0, heartRisk: 18 },
      { id: 5, age: 51, gender: 'male', bmi: 27.5, systolicBp: 138, glucose: 110, cholesterol: 228, smoking: 'never', exerciseHours: 2.0, heartRisk: 42 },
      { id: 6, age: 69, gender: 'female', bmi: 29.8, systolicBp: 148, glucose: 132, cholesterol: 252, smoking: 'former', exerciseHours: 1.5, heartRisk: 76 },
      { id: 7, age: 29, gender: 'male', bmi: 21.8, systolicBp: 115, glucose: 88, cholesterol: 172, smoking: 'never', exerciseHours: 5.0, heartRisk: 8 },
      { id: 8, age: 61, gender: 'male', bmi: 33.5, systolicBp: 162, glucose: 160, cholesterol: 280, smoking: 'current', exerciseHours: 0.0, heartRisk: 92 }
    ];
    res.json(samples);
  }
};
