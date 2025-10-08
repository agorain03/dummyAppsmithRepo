export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		console.log("Test")
		
	},
	async myFun2 () {
		//	use async-await or promises
		//	await storeValue('varName', 'hello world')
		let d = await Testapi.run()
		console.log(Testapi.data)
	}
}