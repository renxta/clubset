import {
  Environment,
  IntegrationApiKeys,
  IntegrationCommerceCodes,
  WebpayPlus,
} from "transbank-sdk";

type TransbankConfig = {
  environment: Environment;
  commerceCode: string;
  apiKey: string;
};

let configured = false;

const resolveConfig = (): TransbankConfig => {
  const environment =
    process.env.TRANSBANK_ENV === "PROD"
      ? Environment.Production
      : Environment.Integration;

  const commerceCode =
    process.env.TRANSBANK_COMMERCE_CODE ??
    IntegrationCommerceCodes.WEBPAY_PLUS;

  const apiKey = process.env.TRANSBANK_API_KEY ?? IntegrationApiKeys.WEBPAY;

  return { environment, commerceCode, apiKey };
};

const configureTransbank = () => {
  if (configured) return;

  const { environment, commerceCode, apiKey } = resolveConfig();

  if (environment === Environment.Production) {
    WebpayPlus.configureForProduction(commerceCode, apiKey);
  } else {
    WebpayPlus.configureForIntegration(commerceCode, apiKey);
  }

  configured = true;
};

export type WebpayCreateRequest = {
  buyOrder: string;
  sessionId: string;
  amount: number;
  returnUrl: string;
};

export const createWebpayTransaction = async ({
  buyOrder,
  sessionId,
  amount,
  returnUrl,
}: WebpayCreateRequest) => {
  configureTransbank();
  const transaction = new WebpayPlus.Transaction(WebpayPlus.options);
  return transaction.create(buyOrder, sessionId, amount, returnUrl);
};

export const commitWebpayTransaction = async (token: string) => {
  configureTransbank();
  const transaction = new WebpayPlus.Transaction(WebpayPlus.options);
  return transaction.commit(token);
};
