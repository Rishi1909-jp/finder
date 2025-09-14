import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  const { field, category } = req.query;
  const results = [];

  if (!field || !category) {
    return res.status(400).json({ error: "Missing field or category" });
  }

  if (field === "Engineering") {
    if (category === "OBC") {
      results.push({
        title: "Dr. Panjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojna",
        country: "India",
        level: "UG/PG",
        deadline: "2025-03-31",
        link: "https://www.mahadbtmahait.org.in/dr-panjabrao-deshmukh-scholarships-details/"
      });
    }
    if (category === "SC") {
      results.push({
        title: "Post Matric Scholarship for SC Students",
        country: "India",
        level: "UG/PG",
        deadline: "2025-03-31",
        link: "https://www.buddy4study.com/article/maharashtra-scholarship"
      });
    }
    if (category === "ST") {
      results.push({
        title: "Tribal Development Scholarship",
        country: "India",
        level: "UG/PG",
        deadline: "2025-03-31",
        link: "https://www.lcophasegaon.org.in/maharashtra-scholarship-lists-2025/"
      });
    }
    if (category === "EBC") {
      results.push({
        title: "Rajarshi Chhatrapati Shahu Maharaj EBC Scholarship",
        country: "India",
        level: "UG/PG",
        deadline: "2025-03-31",
        link: "https://www.mahadbtmahait.org.in/ebc-scholarship-form-application/"
      });
    }
    if (category === "Open") {
      results.push({
        title: "Merit-Based Open Category Scholarship",
        country: "India",
        level: "UG/PG",
        deadline: "2025-03-31",
        link: "https://www.buddy4study.com/article/maharashtra-scholarship"
      });
    }
  }

  res.json(results);
});

export default router;
