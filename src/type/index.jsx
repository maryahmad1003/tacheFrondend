/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} nom
 * @property {string} prenom
 * @property {string} email
 * @property {'ADMIN' | 'ETUDIANT'} role
 */

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} [description]
 * @property {'A_FAIRE' | 'EN_COURS' | 'TERMINE'} etat
 * @property {number} user_id
 * @property {User} [user]
 */

/**
 * @typedef {Object} RegisterData
 * @property {string} nom
 * @property {string} prenom
 * @property {string} email
 * @property {string} password
 * @property {'ADMIN' | 'ETUDIANT'} role
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User|null} user
 * @property {(email: string, password: string) => Promise<boolean>} login
 * @property {(userData: RegisterData) => Promise<boolean>} register
 * @property {() => void} logout
 * @property {boolean} isLoading
 */
