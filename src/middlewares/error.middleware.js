 const _errorHandler = (err, req, res, next) => {
    // logger.error(`${req.method}-${req.requesUrl}`+ err.message)
    const errorMsg = err.message
    res.status(err.status || 500).json({
      code: -1,
      success: false,
      message: errorMsg,
      data: {}
    })
  
  }

export default _errorHandler