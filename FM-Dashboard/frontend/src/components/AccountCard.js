import React from 'react';

const AccountCard = ({ 
  account, 
  onClick, 
  showActions = true,
  onEdit,
  onDelete,
  className = '' 
}) => {
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: account?.currency || 'USD',
    }).format(amount || 0);
  };

  // Get account type icon
  const getAccountIcon = (type) => {
    switch (type) {
      case 'checking':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        );
      case 'savings':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'credit':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        );
      case 'investment':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        );
      case 'loan':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        );
    }
  };

  // Get account type color
  const getAccountColor = (type) => {
    switch (type) {
      case 'checking':
        return 'text-blue-600 bg-blue-100';
      case 'savings':
        return 'text-green-600 bg-green-100';
      case 'credit':
        return 'text-red-600 bg-red-100';
      case 'investment':
        return 'text-purple-600 bg-purple-100';
      case 'loan':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  // Get balance color based on account type and amount
  const getBalanceColor = (type, balance) => {
    if (type === 'credit' || type === 'loan') {
      return balance > 0 ? 'text-red-600' : 'text-green-600';
    }
    return balance >= 0 ? 'text-green-600' : 'text-red-600';
  };

  if (!account) {
    return (
      <div className="card animate-pulse">
        <div className="card-body">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`card hover:shadow-medium transition-shadow duration-200 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="card-body">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center">
            <div className={`p-2 rounded-lg ${getAccountColor(account.type)}`}>
              {getAccountIcon(account.type)}
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {account.name}
              </h3>
              <p className="text-sm text-gray-500 capitalize">
                {account.type} • {account.bankName}
              </p>
            </div>
          </div>

          {showActions && (
            <div className="flex items-center space-x-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.(account);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                title="Edit account"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.(account);
                }}
                className="p-1 text-gray-400 hover:text-red-600 rounded"
                title="Delete account"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Balance */}
        <div className="mt-4">
          <div className="text-sm text-gray-500 mb-1">Current Balance</div>
          <div className={`text-2xl font-bold ${getBalanceColor(account.type, account.balance)}`}>
            {formatCurrency(account.balance)}
          </div>
        </div>

        {/* Account details */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Account Number</span>
            <span className="font-mono text-gray-900">
              ****{account.accountNumber?.slice(-4)}
            </span>
          </div>
          
          {account.description && (
            <div className="mt-2 text-sm text-gray-600">
              {account.description}
            </div>
          )}
        </div>

        {/* Status indicator */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className={`w-2 h-2 rounded-full ${account.isActive ? 'bg-green-400' : 'bg-red-400'}`}></div>
            <span className="ml-2 text-xs text-gray-500">
              {account.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
          
          <div className="text-xs text-gray-400">
            Updated {new Date(account.updatedAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;