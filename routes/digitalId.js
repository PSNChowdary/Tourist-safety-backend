const express = require('express');
const { DigitalId, User } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { generateDigitalIdHash, verifyDigitalId } = require('../services/blockchainService');

const router = express.Router();

/**
 * @route   GET /api/digital-id/my-id
 * @desc    Get current user's digital ID
 * @access  Private
 */
router.get('/my-id', authenticateToken, async (req, res) => {
  try {
    const digitalId = await DigitalId.findOne({
      where: { user_id: req.user.id },
      include: [{ model: User, as: 'user' }]
    });

    if (!digitalId) {
      return res.status(404).json({
        status: 'error',
        message: 'Digital ID not found'
      });
    }

    res.json({
      status: 'success',
      data: { digitalId }
    });

  } catch (error) {
    console.error('Get digital ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get digital ID',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

/**
 * @route   POST /api/digital-id/generate
 * @desc    Generate digital ID for current user
 * @access  Private
 */
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    // Check if user already has a digital ID
    const existingDigitalId = await DigitalId.findOne({
      where: { user_id: req.user.id }
    });

    if (existingDigitalId) {
      return res.status(400).json({
        status: 'error',
        message: 'Digital ID already exists for this user'
      });
    }

    // Generate new digital ID
    const user = await User.findByPk(req.user.id);
    const digitalIdHash = generateDigitalIdHash(user);

    const digitalId = await DigitalId.create({
      digital_id_hash: digitalIdHash,
      user_id: user.id,
      is_verified: true
    });

    res.status(201).json({
      status: 'success',
      message: 'Digital ID generated successfully',
      data: { digitalId }
    });

  } catch (error) {
    console.error('Generate digital ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to generate digital ID',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

/**
 * @route   POST /api/digital-id/verify
 * @desc    Verify digital ID
 * @access  Public
 */
router.post('/verify', async (req, res) => {
  try {
    const { digitalIdHash } = req.body;

    if (!digitalIdHash) {
      return res.status(400).json({
        status: 'error',
        message: 'Digital ID hash is required'
      });
    }

    // Verify on blockchain
    const verificationResult = await verifyDigitalId(digitalIdHash);

    // Check in database
    const digitalId = await DigitalId.findOne({
      where: { digital_id_hash: digitalIdHash },
      include: [{ model: User, as: 'user' }]
    });

    res.json({
      status: 'success',
      data: {
        isValid: verificationResult.isValid && !!digitalId,
        isVerified: digitalId?.is_verified || false,
        user: digitalId?.user ? {
          id: digitalId.user.id,
          name: digitalId.user.name,
          email: digitalId.user.email,
          role: digitalId.user.role
        } : null,
        verificationResult
      }
    });

  } catch (error) {
    console.error('Verify digital ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to verify digital ID',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

module.exports = router;
