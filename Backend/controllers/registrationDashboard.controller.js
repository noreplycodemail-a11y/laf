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

      paymentVerified,
      paymentRejected,
      paymentPending,

      applicationApproved,
      applicationRejected,
      applicationPending,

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

      // Registration payment status counts
      RegistrationModel.countDocuments({ payment_status: true }),
      RegistrationModel.countDocuments({
        payment_status: false,
        payment_rejection_reason: { $exists: true, $ne: "" },
      }),
      RegistrationModel.countDocuments({
        payment_status: false,
        $or: [
          { payment_rejection_reason: "" },
          { payment_rejection_reason: null },
          { payment_rejection_reason: { $exists: false } },
        ],
      }),

      // Application status counts
      RegistrationModel.countDocuments({ application_status: true }),
      RegistrationModel.countDocuments({
        application_status: false,
        rejection_reason: { $exists: true, $ne: "" },
      }),
      RegistrationModel.countDocuments({
        application_status: false,
        $or: [
          { rejection_reason: "" },
          { rejection_reason: null },
          { rejection_reason: { $exists: false } },
        ],
      }),

      // Payment collection stats (joined with RegistrationModel)
      RegistrationPaymentModel.aggregate([
        {
          $lookup: {
            from: RegistrationModel.collection.name,
            localField: "registrationId",
            foreignField: "_id",
            as: "reg",
          },
        },
        { $unwind: "$reg" },
        {
          $group: {
            _id: null,
            totalCount: { $sum: 1 },
            totalAmount: { $sum: "$amount" },
            approvedCount: {
              $sum: { $cond: [{ $eq: ["$reg.payment_status", true] }, 1, 0] },
            },
            approvedAmount: {
              $sum: {
                $cond: [{ $eq: ["$reg.payment_status", true] }, "$amount", 0],
              },
            },
            rejectedCount: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ["$reg.payment_status", false] },
                      {
                        $gt: [
                          {
                            $strLenCP: {
                              $ifNull: ["$reg.payment_rejection_reason", ""],
                            },
                          },
                          0,
                        ],
                      },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
            rejectedAmount: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ["$reg.payment_status", false] },
                      {
                        $gt: [
                          {
                            $strLenCP: {
                              $ifNull: ["$reg.payment_rejection_reason", ""],
                            },
                          },
                          0,
                        ],
                      },
                    ],
                  },
                  "$amount",
                  0,
                ],
              },
            },
            pendingCount: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ["$reg.payment_status", false] },
                      {
                        $eq: [
                          {
                            $strLenCP: {
                              $ifNull: ["$reg.payment_rejection_reason", ""],
                            },
                          },
                          0,
                        ],
                      },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
            pendingAmount: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ["$reg.payment_status", false] },
                      {
                        $eq: [
                          {
                            $strLenCP: {
                              $ifNull: ["$reg.payment_rejection_reason", ""],
                            },
                          },
                          0,
                        ],
                      },
                    ],
                  },
                  "$amount",
                  0,
                ],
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
      approvedCount: 0,
      approvedAmount: 0,
      rejectedCount: 0,
      rejectedAmount: 0,
      pendingCount: 0,
      pendingAmount: 0,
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
        },
        registrationPaymentStatus: {
          verified: paymentVerified,
          pending: paymentPending,
          rejected: paymentRejected,
        },
        applicationStatus: {
          approved: applicationApproved,
          pending: applicationPending,
          rejected: applicationRejected,
        },
        payments: {
          total: pStats.totalCount,
          totalAmount: pStats.totalAmount,
          approved: pStats.approvedCount,
          approvedAmount: pStats.approvedAmount,
          pending: pStats.pendingCount,
          pendingAmount: pStats.pendingAmount,
          rejected: pStats.rejectedCount,
          rejectedAmount: pStats.rejectedAmount,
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
