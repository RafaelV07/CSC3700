const express = require('express')
const pool = require('../util/database')
const { getCoursesWithPrereqs, replaceCompletions } = require('../util/courseData')
const authenticateToken = require('../util/authenticateToken')

const router = express.Router()

const isValidCompletionSet = (courses, completed) => {
  return completed.every(id => {
    const course = courses.find(c => c.id === id)
    return course && course.prerequisites.every(p => completed.includes(p))
  })
}

router.get('/completions', authenticateToken, async (req, res) => {
  const userId = req.user.id
  try {
    const [rows] = await pool.query(
      'SELECT course_id FROM completions WHERE user_id = ? ORDER BY course_id',
      [userId]
    )
    res.json(rows.map(row => row.course_id))
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.put('/completions', authenticateToken, async (req, res) => {
  const userId = req.user.id
  const completed = req.body

  if (!Array.isArray(completed) || !completed.every(id => Number.isInteger(id))) {
    return res.status(400).json({ error: 'Body must be an array of course ids' })
  }

  try {
    const courses = await getCoursesWithPrereqs(pool)
    if (!isValidCompletionSet(courses, completed)) {
      return res.status(400).json({
        error: 'Invalid completion list: a course is missing a prerequisite or does not exist',
      })
    }

    const unique = [...new Set(completed)].sort((a, b) => a - b)
    await replaceCompletions(pool, userId, unique)
    res.json(unique)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
