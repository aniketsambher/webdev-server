import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  // "current" in the path means the signed-in user from the session
  const resolveUserId = (req, res) => {
    const { uid } = req.params;
    if (uid !== "current") {
      return uid;
    }
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser._id;
  };
  const findAllEnrollments = async (req, res) => {
    res.json(await dao.findAllEnrollments());
  };
  const enrollUserInCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    const status = await dao.enrollUserInCourse(uid, req.params.cid);
    res.json(status);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    const status = await dao.unenrollUserFromCourse(uid, req.params.cid);
    res.json(status);
  };
  const findUsersForCourse = async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.cid));
  };
  app.get("/api/enrollments", findAllEnrollments);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
  app.get("/api/courses/:cid/users", findUsersForCourse);
}
