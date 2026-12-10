import RegistrationModel from "../models/RegistrationModel.js";
import RegistrationPaymentModel from "../models/RegistrationPaymentModel.js";

export const getRegistrationDashboard = async (req, res) => {
  try {
    const [
      totalRegistrations,
      laaMembers,
      nonLaaMembers,
      supportingOrganisation,
      otherArchitects,
      students,
      freeRegistrations,
      paidRegistrations,
      registrationOnly,
      registrationPlusStay,
      earlyBirdCount,
      standardCount,

      paymentAgg,
      recentRegistrations,
      recentPayments,
    ] = await Promise.all([
      RegistrationModel.countDocuments(),
      RegistrationModel.countDocuments({ "step1.membership_type": "laa_members" }),
      RegistrationModel.countDocuments({ "step1.membership_type": "non_laa_members" }),
      RegistrationModel.countDocuments({
        "step1.membership_type": "non_laa_members",
        "step1.non_laa_sub_type": "supporting_organisation",
      }),
      RegistrationModel.countDocuments({
        "step1.membership_type": "non_laa_members",
        "step1.non_laa_sub_type": "other_architects",
      }),
      RegistrationModel.countDocuments({ "step1.membership_type": "students" }),
      RegistrationModel.countDocuments({
        $or: [{ "step1.price": 0 }, { "step1.price": null }],
      }),
      RegistrationModel.countDocuments({ "step1.price": { $gt: 0 } }),
      RegistrationModel.countDocuments({ "step1.registration_type": "registration" }),
      RegistrationModel.countDocuments({ "step1.registration_type": "registration_plus_stay" }),
      RegistrationModel.countDocuments({ "step1.pricing_type": "early_bird" }),
      RegistrationModel.countDocuments({ "step1.pricing_type": "standard" }),

      // Payment collection stats grouped by Razorpay order status (created, paid, failed)
      RegistrationPaymentModel.aggregate([
        {
          $group: {
            _id: null,
            totalCount: { $sum: 1 },
            totalAmount: { $sum: "$amount" },
            paidCount: {
              $sum: { $cond: [{ $eq: ["$status", "paid"] }, 1, 0] },
            },
            paidAmount: {
              $sum: {
                $cond: [{ $eq: ["$status", "paid"] }, "$amount", 0],
              },
            },
            createdCount: {
              $sum: { $cond: [{ $eq: ["$status", "created"] }, 1, 0] },
            },
            createdAmount: {
              $sum: {
                $cond: [{ $eq: ["$status", "created"] }, "$amount", 0],
              },
            },
            failedCount: {
              $sum: { $cond: [{ $eq: ["$status", "failed"] }, 1, 0] },
            },
            failedAmount: {
              $sum: {
                $cond: [{ $eq: ["$status", "failed"] }, "$amount", 0],
              },
            },
          },
        },
      ]),

      RegistrationModel.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      RegistrationPaymentModel.find()
        .populate("registrationId")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const pStats = paymentAgg[0] || {
      totalCount: 0,
      totalAmount: 0,
      paidCount: 0,
      paidAmount: 0,
      createdCount: 0,
      createdAmount: 0,
      failedCount: 0,
      failedAmount: 0,
    };

    return res.status(200).json({
      success: true,
      data: {
        registrations: {
          total: totalRegistrations,
          laaMembers,
          nonLaaMembers,
          supportingOrganisation,
          otherArchitects,
          students,
          free: freeRegistrations,
          paid: paidRegistrations,
          registrationOnly,
          registrationPlusStay,
          earlyBird: earlyBirdCount,
          standard: standardCount,
        },
        payments: {
          total: pStats.totalCount,
          totalAmount: pStats.totalAmount,
          paid: pStats.paidCount,
          paidAmount: pStats.paidAmount,
          created: pStats.createdCount,
          createdAmount: pStats.createdAmount,
          failed: pStats.failedCount,
          failedAmount: pStats.failedAmount,
        },
        chartBreakdown: [
          { name: "LAA Members", count: laaMembers },
          { name: "Non-LAA Members", count: nonLaaMembers },
          { name: "Students", count: students },
        ],
        recentRegistrations,
        recentPayments,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load registration dashboard",
    });
  }
};
