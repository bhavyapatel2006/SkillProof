
const LANGUAGE_COMPILERS = {
  python: 'python-3.14',
  cpp: 'g++-15',
}

const runCode = async (req, res) => {
  try {
    const apiKey = process.env.ONLINECOMPILER_API_KEY

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: 'Compiler API key is missing from backend configuration.',
      })
    }

    const { language, code, input = '' } = req.body || {}

    if (
      typeof language !== 'string' ||
      !LANGUAGE_COMPILERS[language.toLowerCase()]
    ) {
      return res.status(400).json({
        success: false,
        message: 'Unsupported language. Choose Python or C++.',
      })
    }

    if (typeof code !== 'string' || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide source code.',
      })
    }

    if (Buffer.byteLength(code, 'utf8') > 100 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'Source code exceeds the 100 KB limit.',
      })
    }

    if (typeof input !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Program input must be text.',
      })
    }

    if (Buffer.byteLength(input, 'utf8') > 100 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'Program input exceeds the 100 KB limit.',
      })
    }

    const compiler = LANGUAGE_COMPILERS[language.toLowerCase()]

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 35000)

    let providerResponse

    try {
      providerResponse = await fetch(
        'https://api.onlinecompiler.io/api/run-code-sync/',
        {
          method: 'POST',
          headers: {
            Authorization: apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            compiler,
            code,
            input,
          }),
          signal: controller.signal,
        }
      )
    } finally {
      clearTimeout(timeout)
    }

    const result = await providerResponse.json().catch(() => ({}))

    if (!providerResponse.ok) {
      return res.status(
        [400, 401, 403, 429, 503].includes(providerResponse.status)
          ? providerResponse.status
          : 502
      ).json({
        success: false,
        message:
          result.error ||
          result.message ||
          'The online compiler could not execute this program.',
      })
    }

    return res.status(200).json({
      success: true,
      language: language.toLowerCase(),
      output: result.output || '',
      error: result.error || '',
      status: result.status || 'unknown',
      exitCode: result.exit_code ?? null,
      executionTime: result.time || null,
      totalTime: result.total || null,
      memory: result.memory || null,
      truncated: result.truncated || false,
    })
  } catch (error) {
    console.error('Compiler execution error:', error.message)

    if (error.name === 'AbortError') {
      return res.status(504).json({
        success: false,
        message: 'Code execution timed out. Please try again.',
      })
    }

    return res.status(502).json({
      success: false,
      message: 'Unable to connect to the online compiler.',
    })
  }
}

module.exports = { runCode }
