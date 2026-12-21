import { COMMANDS } from './commands.js'

export default function UpdateActions(self) {
	const definitions = {}
	for (const [id, command] of Object.entries(COMMANDS)) {
		definitions[id] = {
			name: command.name,
			description: command.description,
			options: command.options,
			callback: async (event) => {
				const message = command.build(event.options, self.state)
				if (message) {
					self.send(message)
				} else {
					self.log('warn', `${command.name}: missing or invalid value, nothing sent`)
				}
			},
		}
	}
	self.setActionDefinitions(definitions)
}
