
import proxy from "express-http-proxy";

export const proxyWithHeaders = (serviceUrl) => {
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      const userId =
        srcReq.user?.userId ||
        srcReq.user?.id ||
        srcReq.user?._id ||
        srcReq.user?.clerkId;

      if (!userId) {
        throw new Error("User ID missing in authenticated request");
      }

      proxyReqOpts.headers["x-user-id"] = String(userId);

      return proxyReqOpts;
    },
  });
};
