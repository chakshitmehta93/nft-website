// NFT Data - Complete JSON data embedded
const nftData = {
  "marketplace": {
    "name": "NFTopia",
    "version": "1.0.0",
    "chainId": 1,
    "network": "Ethereum Mainnet"
  },
  "collections": {
    "explore": [
      {
        "id": 1,
        "title": "Crypto Art #1",
        "price": "0.25",
        "currency": "BTC",
        "image": "nftphoto1.png",
        "creator": "0xArtist1...abc",
        "rarity": "common",
        "likes": 342
      },
      {
        "id": 2,
        "title": "Crypto Art #2",
        "price": "0.40",
        "currency": "BTC",
        "image": "nftphoto2.png",
        "creator": "0xArtist2...def",
        "rarity": "rare",
        "likes": 567
      },
      {
        "id": 3,
        "title": "Crypto Art #3",
        "price": "0.30",
        "currency": "BTC",
        "image": "nftphoto3.png",
        "creator": "0xArtist3...ghi",
        "rarity": "common",
        "likes": 421
      },
      {
        "id": 4,
        "title": "Crypto Art #4",
        "price": "0.18",
        "currency": "BTC",
        "image": "nftphoto4.png",
        "creator": "0xArtist4...jkl",
        "rarity": "uncommon",
        "likes": 289
      },
      {
        "id": 5,
        "title": "Crypto Art #5",
        "price": "0.55",
        "currency": "BTC",
        "image": "nftphoto5.png",
        "creator": "0xArtist5...mno",
        "rarity": "rare",
        "likes": 734
      },
      {
        "id": 6,
        "title": "Crypto Art #6",
        "price": "0.72",
        "currency": "BTC",
        "image": "nftphoto6.png",
        "creator": "0xArtist6...pqr",
        "rarity": "epic",
        "likes": 891
      },
      {
        "id": 7,
        "title": "Crypto Art #7",
        "price": "0.33",
        "currency": "BTC",
        "image": "nftphoto7.png",
        "creator": "0xArtist7...stu",
        "rarity": "uncommon",
        "likes": 456
      },
      {
        "id": 8,
        "title": "Crypto Art #8",
        "price": "0.95",
        "currency": "BTC",
        "image": "nftphoto8.png",
        "creator": "0xArtist8...vwx",
        "rarity": "legendary",
        "likes": 1243
      },
      {
        "id": 9,
        "title": "Crypto Art #9",
        "price": "0.61",
        "currency": "BTC",
        "image": "nftpng9.png",
        "creator": "0xArtist9...yz",
        "rarity": "epic",
        "likes": 678
      }
    ],
    "trending": [
      {
        "id": 101,
        "title": "Trending Art #1",
        "price": "1.2",
        "currency": "BTC",
        "image": "nftphoto4.png",
        "creator": "0xTrending1...abc",
        "volume24h": "12.5 BTC",
        "change24h": "+15.3%",
        "sales": 47
      },
      {
        "id": 102,
        "title": "Trending Art #2",
        "price": "0.85",
        "currency": "BTC",
        "image": "nftphoto8.png",
        "creator": "0xTrending2...def",
        "volume24h": "8.9 BTC",
        "change24h": "+8.7%",
        "sales": 32
      },
      {
        "id": 103,
        "title": "Trending Art #3",
        "price": "0.95",
        "currency": "BTC",
        "image": "nftphoto7.png",
        "creator": "0xTrending3...ghi",
        "volume24h": "10.2 BTC",
        "change24h": "+12.1%",
        "sales": 41
      }
    ]
  },
  "transactions": [
    {
      "txHash": "0x9f8a...f1a",
      "blockNumber": "18234567",
      "timestamp": "2025-09-29T18:15:30Z",
      "from": "0xAa1b...cDef0",
      "to": "0xB1c2...dEf11",
      "collection": "PixelPals",
      "tokenId": 1024,
      "tokenName": "PixelPal #1024",
      "salePrice": {
        "amount": "2.5",
        "currency": "ETH",
        "usdValue": 4500
      },
      "gasUsed": "145000",
      "status": "confirmed",
      "image": "nftphoto7.png"
    },
    {
      "txHash": "0x3e4d...b2c",
      "blockNumber": "18234501",
      "timestamp": "2025-09-29T17:55:12Z",
      "from": "0xCd3e...eFa12",
      "to": "0xDe4f...fAb23",
      "collection": "CryptoCritters",
      "tokenId": 789,
      "tokenName": "CryptoCritter #789",
      "salePrice": {
        "amount": "1.8",
        "currency": "ETH",
        "usdValue": 3240
      },
      "gasUsed": "132000",
      "status": "confirmed",
      "image": "nftphoto8.png"
    }
  ],
  "stats": {
    "totalVolume": "45,234.5 ETH",
    "totalSales": "234,567",
    "totalUsers": "89,234",
    "averagePrice": "0.45 BTC",
    "topCollection": "PixelPals",
    "floorPrice": "0.18 BTC"
  },
  "categories": [
    {
      "name": "Art",
      "count": 12453,
      "volume": "15234 ETH"
    },
    {
      "name": "Gaming",
      "count": 8721,
      "volume": "9876 ETH"
    },
    {
      "name": "Music",
      "count": 4532,
      "volume": "5432 ETH"
    },
    {
      "name": "Photography",
      "count": 6789,
      "volume": "7654 ETH"
    },
    {
      "name": "Collectibles",
      "count": 15678,
      "volume": "18765 ETH"
    }
  ],
  "topCreators": [
    {
      "address": "0xCreator1...abc",
      "name": "CryptoMaster",
      "avatar": "avatar1.png",
      "totalSales": "234.5 ETH",
      "followers": 12500
    },
    {
      "address": "0xCreator2...def",
      "name": "NFTQueen",
      "avatar": "avatar2.png",
      "totalSales": "198.3 ETH",
      "followers": 10200
    },
    {
      "address": "0xCreator3...ghi",
      "name": "DigitalArtist",
      "avatar": "avatar3.png",
      "totalSales": "176.8 ETH",
      "followers": 9800
    }
  ]
};

// Wallet state
let walletConnected = false;
let userAddress = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  console.log('NFT Marketplace Data Loaded:', nftData);
  displayMarketplaceStats();
  initializeWalletButton();
  initializeContactForm();
  initializeBuyButtons();
  addScrollAnimations();
  initializeCreateNFTButton();
});

// Display Marketplace Stats
function displayMarketplaceStats() {
  console.log('=== Marketplace Statistics ===');
  console.log('Total Volume:', nftData.stats.totalVolume);
  console.log('Total Sales:', nftData.stats.totalSales);
  console.log('Total Users:', nftData.stats.totalUsers);
  console.log('Average Price:', nftData.stats.averagePrice);
  console.log('Top Collection:', nftData.stats.topCollection);
  console.log('Floor Price:', nftData.stats.floorPrice);
  console.log('=============================');
}

// Wallet Connection
function initializeWalletButton() {
  const walletBtn = document.querySelector('.btn-wallet');
  
  walletBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (!walletConnected) {
      // Simulate wallet connection
      setTimeout(() => {
        walletConnected = true;
        userAddress = '0x' + Math.random().toString(16).substr(2, 8) + '...';
        walletBtn.textContent = userAddress;
        walletBtn.style.background = '#10b981';
        
        showNotification('Wallet Connected Successfully!', 'success');
        
        // Log wallet info
        console.log('Wallet Connected:', userAddress);
        console.log('Network:', nftData.marketplace.network);
      }, 1000);
      
      walletBtn.textContent = 'Connecting...';
      walletBtn.style.background = '#f59e0b';
    } else {
      // Disconnect wallet
      walletConnected = false;
      userAddress = null;
      walletBtn.textContent = 'Connect Wallet';
      walletBtn.style.background = '#333';
      
      showNotification('Wallet Disconnected', 'info');
      console.log('Wallet Disconnected');
    }
  });
}

// Create NFT Button
function initializeCreateNFTButton() {
  const createBtn = document.querySelector('.btn-create');
  
  createBtn.addEventListener('click', function(e) {
    // If the button links to a new page, e.preventDefault() should not be used
    // on the new 'create.html', the JS on the page handles the logic.
    // For this existing function on index.html:
    
    // The link is now updated to 'create.html', so this logic is slightly redundant
    // but kept for initial project structure.
    
    // if (!walletConnected) {
    //   e.preventDefault();
    //   showNotification('Please connect your wallet first!', 'error');
    //   return;
    // }
    
    // showNotification('Opening NFT Creator... (Demo)', 'info');
    // console.log('Create NFT requested by:', userAddress);
  });
}

// Buy Buttons
function initializeBuyButtons() {
  const buyButtons = document.querySelectorAll('.btn-buy');
  
  buyButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      if (!walletConnected) {
        showNotification('Please connect your wallet to purchase NFTs', 'error');
        return;
      }
      
      const card = this.closest('.card');
      const title = card.querySelector('.title').textContent;
      const price = card.querySelector('.price').textContent;
      
      showNotification(`Processing purchase: ${title} for ${price}`, 'success');
      
      // Log purchase attempt
      console.log('Purchase Attempt:', {
        buyer: userAddress,
        nft: title,
        price: price,
        timestamp: new Date().toISOString()
      });
      
      // Simulate purchase
      setTimeout(() => {
        showNotification(`Successfully purchased ${title}!`, 'success');
        
        // Log successful purchase
        const purchaseData = {
          txHash: '0x' + Math.random().toString(16).substr(2, 40),
          buyer: userAddress,
          nft: title,
          price: price,
          status: 'confirmed',
          timestamp: new Date().toISOString()
        };
        console.log('Purchase Confirmed:', purchaseData);
      }, 2000);
    });
  });
}

// Contact Form Handler
function initializeContactForm() {
  const form = document.querySelector('.contact-form');
  
  // Check if the form exists (it exists on both index.html and create.html)
  if (!form) return; 

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
      name: form.querySelector('input[name="name"]').value,
      email: form.querySelector('input[name="email"]').value,
      message: form.querySelector('textarea[name="message"]').value,
      timestamp: new Date().toISOString(),
      userWallet: walletConnected ? userAddress : 'Not connected'
    };
    
    // Log form data as JSON
    console.log('=== Contact Form Submission ===');
    console.log(JSON.stringify(formData, null, 2));
    console.log('==============================');
    
    // Show success message
    showNotification('Message sent successfully!', 'success');
    
    // Reset form
    form.reset();
  });
}

// Notification System
function showNotification(message, type = 'info') {
  // Remove existing notification if any
  const existing = document.querySelector('.notification');
  if (existing) {
    existing.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  // Style based on type
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6',
    warning: '#f59e0b'
  };
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colors[type]};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    font-size: 14px;
    font-weight: 500;
    max-width: 400px;
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Scroll Animations
function addScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });
  
  // Animate cards on scroll
  document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
  });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Helper function to get NFT by ID
function getNFTById(id) {
  return nftData.collections.explore.find(nft => nft.id === id) || 
         nftData.collections.trending.find(nft => nft.id === id);
}

// Helper function to get trending NFTs
function getTrendingNFTs() {
  return nftData.collections.trending;
}

// Helper function to get transaction history
function getTransactionHistory() {
  return nftData.transactions;
}

// Export functions for console access
window.nftMarketplace = {
  data: nftData,
  getNFTById: getNFTById,
  getTrendingNFTs: getTrendingNFTs,
  getTransactionHistory: getTransactionHistory,
  walletConnected: () => walletConnected,
  userAddress: () => userAddress
};

console.log('NFT Marketplace Loaded! Access data via: window.nftMarketplace');