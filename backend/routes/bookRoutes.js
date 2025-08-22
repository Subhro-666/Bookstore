const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/:pdfName', (req, res) => {
  const pdfMap = {
    'dune.pdf': 'Dune.pdf',
    'robinson-crusoe.pdf': 'RobinsonCrusoe.pdf',
    'invisible-man.pdf': 'TheInvisibleMan.pdf',
    'harry-potter.pdf': 'HarryPotterAndTheGobletOfFire.pdf',
    'merchant-of-venice.pdf': 'TheMerchantOfVenice.pdf',
    'game-of-thrones.pdf': 'GameOfThrones.pdf',
    'half-girlfriend.pdf': 'HalfGirlfriend.pdf',
    'my-fault.pdf': 'MyFault.pdf',
  };
  const pdfFile = pdfMap[req.params.pdfName];
  if (!pdfFile) return res.status(404).send('PDF not found');
  const filePath = path.join(__dirname, '..', 'assets', pdfFile);
  res.sendFile(filePath);
});

module.exports = router;