// Uses window.nftMarketplace JSON (from script.js) to render cards with OOP

class NftCard {
  constructor(data) {
    this.data = data;
  }

  createElement() {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = this.data.image || 'nftphoto1.png';
    img.alt = this.data.title || 'NFT';

    const content = document.createElement('div');
    content.className = 'card-content';

    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = this.data.title || 'Unnamed NFT';

    const price = document.createElement('p');
    price.className = 'price';
    if (this.data.price && this.data.currency) {
      price.textContent = `Price: ${this.data.price} ${this.data.currency}`;
    } else {
      price.textContent = 'Price: Not listed';
    }

    const btn = document.createElement('a');
    btn.href = '#';
    btn.className = 'btn-buy';
    btn.textContent = 'Buy Now';

    content.appendChild(title);
    content.appendChild(price);
    content.appendChild(btn);

    card.appendChild(img);
    card.appendChild(content);

    return card;
  }
}

class NftGrid {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.items = [];
  }

  loadFromArray(arr) {
    this.items = arr.map(obj => new NftCard(obj));
    this.render();
  }

  render() {
    if (!this.container) return;
    this.container.innerHTML = '';
    if (!this.items.length) {
      this.container.innerHTML = '<p>No NFTs available.</p>';
      return;
    }
    this.items.forEach(card => {
      this.container.appendChild(card.createElement());
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (!window.nftMarketplace || !window.nftMarketplace.data) return;

  // For trending page
  const trendingContainer = document.getElementById('trendingGrid');
  if (trendingContainer && window.nftMarketplace.getTrendingNFTs) {
    const trending = window.nftMarketplace.getTrendingNFTs();
    const grid = new NftGrid('#trendingGrid');
    grid.loadFromArray(trending);
  }

  // For explore page
  const exploreContainer = document.getElementById('exploreGrid');
  if (exploreContainer && window.nftMarketplace.data.collections) {
    const explore = window.nftMarketplace.data.collections.explore || [];
    const grid = new NftGrid('#exploreGrid');
    grid.loadFromArray(explore);
  }
});
