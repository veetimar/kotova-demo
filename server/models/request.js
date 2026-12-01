const mongoose = require('mongoose')

const requestSchema = mongoose.Schema({
  text: {
    type: String,
    required: true,
    minLength: 10,
  },
  address: {
    type: String,
    required: true,
  },
  user: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
})

requestSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

module.exports = mongoose.model('Request', requestSchema)
