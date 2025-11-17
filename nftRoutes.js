const express = require('express');
const router = express.Router();
const Nft = require('../models/Nft');

// Admin list
router.get('/admin', async (req, res) => {
  const nfts = await Nft.find().sort({ createdAt: -1 });
  res.render('admin-nfts', { title: 'Manage NFTs', nfts });
});

// New form
router.get('/admin/new', (req, res) => {
  res.render('nft-form', { title: 'New NFT', nft: {} });
});

// Create
router.post('/admin', async (req, res) => {
  const { title, price, currency, image, creator, rarity, likes, isTrending } = req.body;
  await Nft.create({
    title,
    price,
    currency,
    image,
    creator,
    rarity,
    likes: likes || 0,
    isTrending: isTrending === 'on'
  });
  res.redirect('/nfts/admin');
});

// Edit form
router.get('/admin/:id/edit', async (req, res) => {
  const nft = await Nft.findById(req.params.id);
  if (!nft) return res.status(404).render('404', { title: 'NFT Not Found' });
  res.render('nft-form', { title: 'Edit NFT', nft });
});

// Update
router.post('/admin/:id/update', async (req, res) => {
  const { title, price, currency, image, creator, rarity, likes, isTrending } = req.body;
  await Nft.findByIdAndUpdate(req.params.id, {
    title,
    price,
    currency,
    image,
    creator,
    rarity,
    likes: likes || 0,
    isTrending: isTrending === 'on'
  });
  res.redirect('/nfts/admin');
});

// Delete
router.post('/admin/:id/delete', async (req, res) => {
  await Nft.findByIdAndDelete(req.params.id);
  res.redirect('/nfts/admin');
});

// JSON API (for client-side usage if needed)
router.get('/api/all', async (req, res) => {
  const nfts = await Nft.find().sort({ createdAt: -1 });
  res.json(nfts);
});

module.exports = router;
