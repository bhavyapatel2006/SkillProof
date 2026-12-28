
import { useMemo, useState } from 'react'
import './data-analysis.css'

const initialData = [
  { id: 1001, date: '2026-01-04', product: 'Laptop', region: 'North', quantity: 2, price: 55000 },
  { id: 1002, date: '2026-01-05', product: 'Phone', region: 'West', quantity: 5, price: 18000 },
  { id: 1003, date: '2026-01-06', product: 'Tablet', region: 'South', quantity: 3, price: 22000 },
  { id: 1004, date: '2026-01-07', product: 'Laptop', region: 'East', quantity: 1, price: 55000 },
  { id: 1005, date: '2026-01-08', product: 'Phone', region: 'North', quantity: 4, price: 18000 },
  { id: 1006, date: '2026-01-09', product: 'Monitor', region: 'West', quantity: 6, price: 12000 },
  { id: 1007, date: '2026-01-10', product: 'Tablet', region: 'East', quantity: 2, price: 22000 },
  { id: 1008, date: '2026-01-11', product: 'Laptop', region: 'South', quantity: 3, price: 55000 },
  { id: 1009, date: '2026-01-12', product: 'Monitor', region: 'North', quantity: 4, price: 12000 },
  { id: 1010, date: '2026-01-13', product: 'Phone', region: 'South', quantity: 7, price: 18000 },
  { id: 1011, date: '2026-01-14', product: 'Tablet', region: 'West', quantity: 5, price: 22000 },
  { id: 1012, date: '2026-01-15', product: 'Monitor', region: 'East', quantity: 3, price: 12000 }
]

function DataAnalysisWorkspace() {
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [product, setProduct] = useState('All')
  const [sortBy, setSortBy] = useState('id')
  const [sortDirection, setSortDirection] = useState('asc')
  const [findings, setFindings] = useState('')
  const [operation, setOperation] = useState('sum')
  const [analysisColumn, setAnalysisColumn] = useState('revenue')
  const [submitted, setSubmitted] = useState(false)

  const data = useMemo(
    () =>
      initialData.map(item => ({
        ...item,
        revenue: item.quantity * item.price
      })),
    []
  )

  const filteredData = useMemo(() => {
    const result = data.filter(item => {
      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        String(item.id).includes(searchText) ||
        item.product.toLowerCase().includes(searchText) ||
        item.region.toLowerCase().includes(searchText)

      return (
        matchesSearch &&
        (region === 'All' || item.region === region) &&
        (product === 'All' || item.product === product)
      )
    })

    result.sort((a, b) => {
      const first = a[sortBy]
      const second = b[sortBy]

      const comparison =
        typeof first === 'string'
          ? first.localeCompare(second)
          : first - second

      return sortDirection === 'asc' ? comparison : -comparison
    })

    return result
  }, [data, search, region, product, sortBy, sortDirection])

  const totalRevenue = filteredData.reduce(
    (sum, item) => sum + item.revenue,
    0
  )

  const totalOrders = filteredData.length

  const totalUnits = filteredData.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  const averageOrder = totalOrders
    ? totalRevenue / totalOrders
    : 0

  const analysisValues = filteredData.map(item =>
    analysisColumn === 'revenue'
      ? item.revenue
      : item[analysisColumn]
  )

  const calculatedValue = (() => {
    if (!analysisValues.length) return 0

    switch (operation) {
      case 'average':
        return analysisValues.reduce((a, b) => a + b, 0) /
          analysisValues.length

      case 'min':
        return Math.min(...analysisValues)

      case 'max':
        return Math.max(...analysisValues)

      default:
        return analysisValues.reduce((a, b) => a + b, 0)
    }
  })()

  const productTotals = [
    'Laptop',
    'Phone',
    'Tablet',
    'Monitor'
  ].map(name => ({
    name,
    revenue: filteredData
      .filter(item => item.product === name)
      .reduce((sum, item) => sum + item.revenue, 0)
  }))

  const highestProduct = [...productTotals].sort(
    (a, b) => b.revenue - a.revenue
  )[0]

  const maxChartValue = Math.max(
    ...productTotals.map(item => item.revenue),
    1
  )

  const handleSort = column => {
    if (sortBy === column) {
      setSortDirection(current =>
        current === 'asc' ? 'desc' : 'asc'
      )
    } else {
      setSortBy(column)
      setSortDirection('asc')
    }
  }

  const resetWorkspace = () => {
    setSearch('')
    setRegion('All')
    setProduct('All')
    setSortBy('id')
    setSortDirection('asc')
    setFindings('')
    setOperation('sum')
    setAnalysisColumn('revenue')
    setSubmitted(false)
  }

  const handleSubmit = () => {
    if (!findings.trim()) {
      alert('Please write your analysis findings before submitting.')
      return
    }

    setSubmitted(true)

    alert(
      'Your findings have been recorded in this workspace. They will be included in the final assessment submission when backend integration is completed.'
    )
  }

  const formatCurrency = value =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)

  return (
    <main className="data-workspace">
      <header className="data-header">
        <div>
          <span className="data-eyebrow">
            SKILLPROOF / PRACTICAL WORKSPACE
          </span>

          <h1>Data Analysis Lab</h1>

          <p>
            Explore the dataset, calculate metrics, identify patterns
            and present your findings.
          </p>
        </div>

        <span className="data-skill-tag">
          Data Analysis
        </span>
      </header>

      <section className="data-instructions">
        <h2>Your Task</h2>

        <p>
          Analyse the sales dataset below. Compare product performance,
          explore regional sales, calculate useful statistics and write
          at least two meaningful observations based on your analysis.
        </p>
      </section>

      <section className="data-kpi-grid">
        <article className="data-kpi">
          <span>Total Revenue</span>
          <strong>{formatCurrency(totalRevenue)}</strong>
        </article>

        <article className="data-kpi">
          <span>Total Orders</span>
          <strong>{totalOrders}</strong>
        </article>

        <article className="data-kpi">
          <span>Units Sold</span>
          <strong>{totalUnits}</strong>
        </article>

        <article className="data-kpi">
          <span>Average Order Value</span>
          <strong>{formatCurrency(averageOrder)}</strong>
        </article>
      </section>

      <section className="data-panel">
        <div className="data-section-heading">
          <div>
            <h2>Sales Dataset</h2>
            <p>Search, filter and sort the available records.</p>
          </div>

          <span>{filteredData.length} records</span>
        </div>

        <div className="data-filters">
          <input
            type="text"
            placeholder="Search product, region or order ID..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <select
            value={region}
            onChange={event => setRegion(event.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="West">West</option>
          </select>

          <select
            value={product}
            onChange={event => setProduct(event.target.value)}
          >
            <option value="All">All Products</option>
            <option value="Laptop">Laptop</option>
            <option value="Phone">Phone</option>
            <option value="Tablet">Tablet</option>
            <option value="Monitor">Monitor</option>
          </select>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {[
                  ['id', 'Order ID'],
                  ['date', 'Date'],
                  ['product', 'Product'],
                  ['region', 'Region'],
                  ['quantity', 'Quantity'],
                  ['price', 'Unit Price'],
                  ['revenue', 'Revenue']
                ].map(([key, label]) => (
                  <th key={key}>
                    <button
                      type="button"
                      onClick={() => handleSort(key)}
                    >
                      {label}{' '}
                      {sortBy === key
                        ? sortDirection === 'asc' ? '↑' : '↓'
                        : '↕'}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredData.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.date}</td>
                  <td>{item.product}</td>
                  <td>{item.region}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.price)}</td>
                  <td>{formatCurrency(item.revenue)}</td>
                </tr>
              ))}

              {!filteredData.length && (
                <tr>
                  <td colSpan="7" className="data-empty">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="data-analysis-grid">
        <article className="data-panel">
          <h2>Product Revenue Comparison</h2>

          <p className="data-muted">
            Revenue generated by each product in the filtered dataset.
          </p>

          <div className="data-chart">
            {productTotals.map(item => (
              <div className="data-chart-row" key={item.name}>
                <span>{item.name}</span>

                <div className="data-chart-track">
                  <div
                    className="data-chart-bar"
                    style={{
                      width: `${(item.revenue / maxChartValue) * 100}%`
                    }}
                  />
                </div>

                <strong>{formatCurrency(item.revenue)}</strong>
              </div>
            ))}
          </div>

          <p className="data-insight">
            Highest revenue product:{' '}
            <strong>
              {filteredData.length
                ? highestProduct.name
                : 'No data'}
            </strong>
          </p>
        </article>

        <article className="data-panel">
          <h2>Statistical Calculator</h2>

          <p className="data-muted">
            Choose a column and calculate a value.
          </p>

          <label className="data-label">Column</label>

          <select
            value={analysisColumn}
            onChange={event => setAnalysisColumn(event.target.value)}
          >
            <option value="revenue">Revenue</option>
            <option value="quantity">Quantity</option>
            <option value="price">Unit Price</option>
          </select>

          <label className="data-label">Operation</label>

          <select
            value={operation}
            onChange={event => setOperation(event.target.value)}
          >
            <option value="sum">Sum</option>
            <option value="average">Average</option>
            <option value="min">Minimum</option>
            <option value="max">Maximum</option>
          </select>

          <div className="data-calculation-result">
            <span>Calculated Result</span>

            <strong>
              {analysisColumn === 'revenue'
                ? formatCurrency(calculatedValue)
                : calculatedValue.toLocaleString('en-IN', {
                    maximumFractionDigits: 2
                  })}
            </strong>
          </div>
        </article>
      </section>

      <section className="data-panel data-findings">
        <h2>Analysis Findings</h2>

        <p className="data-muted">
          Explain the patterns you discovered. Support your conclusions
          with figures from the dataset.
        </p>

        <textarea
          value={findings}
          onChange={event => {
            setFindings(event.target.value)
            setSubmitted(false)
          }}
          placeholder="Example: Laptop sales generated the highest revenue in the dataset. The North region recorded..."
          rows="6"
        />

        <div className="data-actions">
          <button
            type="button"
            className="data-reset-button"
            onClick={resetWorkspace}
          >
            Reset Workspace
          </button>

          <button
            type="button"
            className="data-submit-button"
            onClick={handleSubmit}
          >
            {submitted ? 'Findings Recorded' : 'Record My Findings'}
          </button>
        </div>

        <p className="data-note">
          Your work is currently stored only in this browser session.
          Backend saving and final assessment submission will be
          connected later.
        </p>
      </section>
    </main>
  )
}

export default DataAnalysisWorkspace
