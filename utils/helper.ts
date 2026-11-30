export class Helper {

	/**
	 * Remove all characters from the input except digits and the decimal point,
	 * then convert the resulting value to a number.
	 */
	static convertPriceToNumber(price: string): number {
		const cleaned = price.replace(/[^\d.]/g, '');
		return Number(cleaned);
	}

	/**
	 * Return fixed product details.
	 */
	static getProductDetails() {
		return {
			productName: 'MacBook',
			productQuantity: '1',
			totalPrice: '$602.00'
		};
	}

	/**
	 * Return fixed login details.
	 */
	static getLoginDetails() {
		return {
			email: 'phaniatw12@gmail.com',
			password: 'atw@123'
		};
	}
}