import React from 'react'
import { useParams } from 'react-router-dom'

function ReviewDetails() {
    let {reviewId}=useParams()
  return (
    <>
        <h4>Review for :{reviewId}</h4>
    </>
  )
}

export default ReviewDetails