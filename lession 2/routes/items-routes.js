

const express = require('express')


const router = express.Router()
const {asyncHandler} = require('../middleware/errorHandler')

const items = [
    {
        id: 1,
        name : 'item 1'
    },
      {
        id: 2,
        name : 'item 2'
    },
      {
        id: 3,
        name : 'item 3'
    },
      {
        id: 4,
        name : 'item 4'
    },
      {
        id: 5,
        name : 'item 5'
    },
];

router.get('/items', asyncHandler(async (req, res)=>{
    res.json(items)
})
);
router.post('/items', asyncHandler(async (req, res)=>{
  if(!req.body.name){
    throw new Error("item name is required", 400);
    
  }
  const newLycreatedItem = {
    id : items.length + 1,
    name : req.body.name
  }
  items.push(newLycreatedItem)
  return res.status(201).json({
    newLycreatedItem
  })
}))

module.exports = router;