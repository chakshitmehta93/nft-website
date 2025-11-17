const express = require('express');
const router = express.Router();
const Nft = require('../models/Nft');

// Home
router.get('/', async (req, res) => {
  const trending = await Nft.find({ isTrending: true }).sort({ createdAt: -1 }).limit(6);
  res.render('index', { title: 'NFTopia - Home', trending });
});

// Explore page (DB-driven list)
router.get('/explore', async (req, res) => {
  const nfts = await Nft.find().sort({ createdAt: -1 });
  res.render('explore', { title: 'Explore NFTs', nfts });
});

// Plans
router.get('/plans', (req, res) => {
  res.render('explore_plans', { title: 'Explore Plans' });
});

// Trending (JSON + OOP on client)
router.get('/trending', (req, res) => {
  res.render('trending', { title: 'Trending NFTs' });
});

// History
router.get('/history', (req, res) => {
  res.render('history', { title: 'NFT History' });
});

// Create NFT (form that uses MongoDB)
router.get('/create', (req, res) => {
  res.render('create', { title: 'Create NFT' });
});

module.exports = router;
