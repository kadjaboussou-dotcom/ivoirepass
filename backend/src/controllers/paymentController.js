class PaymentController {
  static async initiatePayment(req, res) {
    res.json({ success: true, message: 'Paiement initié' });
  }

  static async paymentCallback(req, res) {
    res.json({ success: true, message: 'Callback reçu' });
  }

  static async checkStatus(req, res) {
    res.json({ success: true, status: 'pending' });
  }

  static async getUserPayments(req, res) {
    res.json({ success: true, payments: [] });
  }
}

module.exports = PaymentController;
