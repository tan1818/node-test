const express = require('express')
var cors = require('cors')
const app = express()
const port = 3000

app.use(cors())
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/user/:id', (req, res) => {
  // const q = req.params
  // console.log(q.id)

  const q = req.query
  console.log(q)

  res.json({'userid': q.id})
})
app.get('/sound/:name', (req, res) => {
  const { name } = req.params

  if(name == 'dog'){
    res.json({'sound':'ohoh'})
  } else if (name == 'cat'){
    res.json({'sound':'maui'})
  } else if (name == 'pig'){
    res.json({'sound':'kung'})
  } else {
    res.json({'sound':'알수없음'})
  }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
