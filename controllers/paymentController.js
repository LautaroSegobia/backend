
import mercadopago from "mercadopago";
mercadopago.configurations.setAccessToken(process.env.MERCADO_PAGO_ACCESS_TOKEN);

export const createPreference = async (req, res, next) => {
  try {
    const { items, back_urls } = req.body;
    const preference = await mercadopago.preferences.create({ items, back_urls });
    res.json(preference.response);
  } catch (err) { next(err); }
};
