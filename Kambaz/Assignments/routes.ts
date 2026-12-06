import AssignmentsDao from "./dao";
export default function AssignmentRoutes(app) {
  const dao = AssignmentsDao();
  const findAssignmentsForCourse = async (req, res) => {
    res.json(await dao.findAssignmentsForCourse(req.params.courseId));
  };
  const createAssignmentForCourse = async (req, res) => {
    const created = await dao.createAssignment({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const updateAssignment = async (req, res) => {
    const { assignmentId } = req.params;
    const { _id, ...updates } = req.body;
    void _id;
    const status = await dao.updateAssignment(assignmentId, updates);
    if (status.matchedCount === 0) {
      res.status(404).json({ message: `Unable to update assignment ${assignmentId}` });
      return;
    }
    res.json(await dao.findAssignmentById(assignmentId));
  };
  const deleteAssignment = async (req, res) => {
    const status = await dao.deleteAssignment(req.params.assignmentId);
    res.json(status);
  };
  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
