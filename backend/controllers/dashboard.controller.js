import ScanHistory from '../models/ScanHistory.js';
import Incident from '../models/Incident.js';

/**
 * Compile analytics metrics for dashboard dashboard widgets
 * @route GET /api/dashboard/stats
 */
export const getStats = async (req, res, next) => {
  try {
    // 1. Core aggregations
    const totalScans = await ScanHistory.countDocuments();
    const phishingCount = await ScanHistory.countDocuments({ verdict: 'PHISHING' });
    const suspiciousCount = await ScanHistory.countDocuments({ verdict: 'SUSPICIOUS' });
    const safeCount = await ScanHistory.countDocuments({ verdict: 'SAFE' });

    // 2. Fetch recent escalated incidents (limit 5)
    const recentIncidents = await Incident.find()
      .populate({
        path: 'scanId',
        select: 'riskScore verdict domainMetadata'
      })
      .sort({ createdAt: -1 })
      .limit(5);

    // 3. Compile daily threat volume (last 7 days)
    const statsHistory = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i, 0, 0, 0, 0);
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i, 23, 59, 59, 999);

      const dayPhish = await ScanHistory.countDocuments({
        verdict: 'PHISHING',
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });

      const daySusp = await ScanHistory.countDocuments({
        verdict: 'SUSPICIOUS',
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });

      const daySafe = await ScanHistory.countDocuments({
        verdict: 'SAFE',
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });

      // Format date label (e.g., Jun 22)
      const dateLabel = startOfDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      statsHistory.push({
        date: dateLabel,
        phishing: dayPhish,
        suspicious: daySusp,
        safe: daySafe
      });
    }

    res.status(200).json({
      success: true,
      stats: {
        totalScans,
        phishingCount,
        suspiciousCount,
        safeCount,
        recentIncidents,
        statsHistory
      }
    });

  } catch (error) {
    next(error);
  }
};
