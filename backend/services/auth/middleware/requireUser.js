
import { getAuth, clerkClient } from "@clerk/express";
import User from "../models/user.model.js";

export async function requireUser(req, res, next) {
  try {
    // 1. Get authentication information from Clerk
    const { isAuthenticated, userId } = getAuth(req);

    // 2. Check whether the user is authenticated
    if (!isAuthenticated) {
      return res.status(401).json({
        error: "Not authenticated"
      });
    }

    // 3. Find the user in MongoDB
    let user = await User.findOne({
      clerkUserId: userId
    });

    // 4. If user doesn't exist, create one
    if (!user) {
      // Fetch user details from Clerk
      const clerkUser = await clerkClient.users.getUser(userId);

      // Get primary email
      const primaryEmail = clerkUser.emailAddresses.find(
        email => email.id === clerkUser.primaryEmailAddressId
      );

      if (!primaryEmail) {
        return res.status(400).json({
          error: "Primary email not found"
        });
      }

      // Create MongoDB user
      user = await User.create({
        clerkUserId: userId,
        name: [clerkUser.firstName, clerkUser.lastName]
          .filter(Boolean)
          .join(" ") || "Unknown",
        email: primaryEmail.emailAddress
      });
    }

    // 5. Attach MongoDB user to request
    req.user = user;
    console.log("User saved/found:", user._id, user.email)
    // 6. Pass control to the next middleware/controller
    next();

  } catch (error) {
    console.error("Require User Error:", error);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
};