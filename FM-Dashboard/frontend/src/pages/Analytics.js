import React, { useState, useEffect } from 'react';
import { transactionsAPI } from '../api/api';
import Chart, { 
  IncomeExpenseChart, 
  CategorySpendingChart, 
  MonthlyTrendChart 
} from '../components/Chart';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [error, setError] = useState(null);

  // Sample data for demonstration
  const sampleIncomeExpenseData = [
    { name: 'Jan', income: 4000, expenses: 2400 },
    { name: 'Feb', income: 3000, expenses: 1398 },
    { name: 'Mar', income: 2000, expenses: 9800 },
    { name: 'Apr', income: 2780, expenses: 3908 },
    { name: 'May', income: 1890, expenses: 4800 },
    { name: 'Jun', income: 2390, expenses: 3800 },
  ];

  const sampleCategoryData = [
    { name: 'Food & Dining', value: 1200 },
    { name: 'Transportation', value: 800 },
    { name: 'Entertainment', value: 600 },
    { name: 'Utilities', value: 450 },
    { name: 'Shopping', value: 750 },
    { name: 'Healthcare', value: 300 },
    { name: 'Education', value: 200 },
  ];

  const sampleMonthlyTrend = [
    { name: 'Jan', balance: 2500, income: 4000, expenses: 2400 },
    { name: 'Feb', balance: 3102, income: 3000, expenses: 1398 },
    { name: 'Mar', balance: -6698, income: 2000, expenses: 9800 },
    { name: 'Apr', balance: -7826, income: 2780, expenses: 3908 },
    { name: 'May', balance: -10736, income: 1890, expenses: 4800 },
    { name: 'Jun', balance: -12146, income: 2390, expenses: 3800 },
  ];

  useEffect(() => {
    fetchAnalytics();
  }, [selectedPeriod]);

  const fetchAnalytics = async () => {
    try {
      setIsLoading(true);
      const response = await transactionsAPI.getTransactionAnalytics(selectedPeriod);
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setError('Failed to load analytics data');
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  const calculateTotals = () => {
    if (!analytics || !analytics.analytics) {
      return { totalIncome: 0, totalExpenses: 0, netIncome: 0 };
    }

    const income = analytics.analytics.find(item => item._id === 'income');
    const expenses = analytics.analytics.find(item => item._id === 'expense');

    const totalIncome = income?.totalAmount || 0;
    const totalExpenses = expenses?.totalAmount || 0;
    const netIncome = totalIncome - totalExpenses;

    return { totalIncome, totalExpenses, netIncome };
  };

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case '7d': return 'Last 7 Days';
      case '30d': return 'Last 30 Days';
      case '90d': return 'Last 90 Days';
      case '1y': return 'Last Year';
      default: return 'Last 30 Days';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const { totalIncome, totalExpenses, netIncome } = calculateTotals();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">
            Analyze your financial patterns and trends
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">Period:</label>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="input"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Income</p>
                <p className="text-2xl font-semibold text-green-600">
                  {formatCurrency(totalIncome)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Expenses</p>
                <p className="text-2xl font-semibold text-red-600">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg ${netIncome >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                <svg className={`w-6 h-6 ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Net Income</p>
                <p className={`text-2xl font-semibold ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(netIncome)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Savings Rate</p>
                <p className="text-2xl font-semibold text-blue-600">
                  {totalIncome > 0 ? formatPercentage(netIncome / totalIncome) : '0%'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses Trend */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Income vs Expenses - {getPeriodLabel()}</h3>
          </div>
          <div className="card-body">
            <IncomeExpenseChart data={sampleIncomeExpenseData} />
          </div>
        </div>

        {/* Monthly Balance Trend */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Balance Trend</h3>
          </div>
          <div className="card-body">
            <MonthlyTrendChart data={sampleMonthlyTrend} />
          </div>
        </div>
      </div>

      {/* Category Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Spending by Category</h3>
          </div>
          <div className="card-body">
            <CategorySpendingChart data={sampleCategoryData} />
          </div>
        </div>

        {/* Top Categories Table */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">Top Spending Categories</h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {sampleCategoryData.slice(0, 5).map((category, index) => {
                const percentage = (category.value / sampleCategoryData.reduce((sum, cat) => sum + cat.value, 0)) * 100;
                return (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-primary-600 font-medium text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{category.name}</p>
                        <p className="text-xs text-gray-500">{percentage.toFixed(1)}% of total</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{formatCurrency(category.value)}</p>
                      <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Financial Health Metrics */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">Financial Health Metrics</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {totalIncome > 0 ? formatPercentage(netIncome / totalIncome) : '0%'}
              </div>
              <div className="text-sm text-gray-600">Savings Rate</div>
              <div className="text-xs text-gray-500 mt-1">
                Recommended: 20%+
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {totalExpenses > 0 ? Math.round((sampleCategoryData.find(cat => cat.name === 'Food & Dining')?.value || 0) / totalExpenses * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600">Food Spending</div>
              <div className="text-xs text-gray-500 mt-1">
                Recommended: 10-15%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {totalExpenses > 0 ? Math.round((sampleCategoryData.find(cat => cat.name === 'Entertainment')?.value || 0) / totalExpenses * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600">Entertainment</div>
              <div className="text-xs text-gray-500 mt-1">
                Recommended: 5-10%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">Insights & Recommendations</h3>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">Good Savings Rate</h4>
                <p className="text-sm text-gray-600">
                  Your current savings rate is healthy. Keep up the good work!
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">High Food Spending</h4>
                <p className="text-sm text-gray-600">
                  Consider meal planning or cooking at home more often to reduce food expenses.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">Budget Opportunity</h4>
                <p className="text-sm text-gray-600">
                  Set specific budgets for each category to better track your spending goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;