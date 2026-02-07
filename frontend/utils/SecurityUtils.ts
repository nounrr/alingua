// Utilitaires de validation et sanitisation pour la sécurité
export class SecurityUtils {
  
  /**
   * Sanitise une chaîne pour prévenir les injections XSS
   */
  static sanitizeString(input: string): string {
    if (!input) return '';
    
    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      .trim();
  }

  /**
   * Valide un email
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Valide un mot de passe fort
   */
  static isValidPassword(password: string): { valid: boolean; message: string } {
    if (password.length < 8) {
      return { valid: false, message: 'Password must be at least 8 characters long' };
    }
    
    if (!/[A-Z]/.test(password)) {
      return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    
    if (!/[a-z]/.test(password)) {
      return { valid: false, message: 'Password must contain at least one lowercase letter' };
    }
    
    if (!/\d/.test(password)) {
      return { valid: false, message: 'Password must contain at least one number' };
    }
    
    return { valid: true, message: 'Password is valid' };
  }

  /**
   * Valide un numéro de téléphone avec des patterns internationaux
   */
  static isValidPhone(phone: string): boolean {
    if (!phone) return true; // Optionnel
    
    // Nettoyer le numéro (supprimer espaces, tirets, parenthèses)
    const cleanPhone = phone.replace(/[\s\-().]/g, '');
    
    // Patterns pour différents formats:
    // - International: +33123456789 (8-15 chiffres après le +)
    // - National: 0123456789 (8-12 chiffres)
    // - Avec indicatif: 33123456789 (8-15 chiffres)
    const patterns = [
      /^\+[1-9]\d{7,14}$/,        // Format international: +33123456789
      /^0[1-9]\d{7,11}$/,         // Format national: 0123456789
      /^[1-9]\d{7,14}$/,          // Sans préfixe: 33123456789
    ];
    
    return patterns.some(pattern => pattern.test(cleanPhone));
  }

  /**
   * Valide un ID national
   */
  static isValidNationalId(nationalId: string): boolean {
    // Format basique : alphanumeric, 6-20 caractères
    const idRegex = /^[A-Za-z0-9]{6,20}$/;
    return idRegex.test(nationalId);
  }

  /**
   * Nettoie les données d'entrée utilisateur
   */
  static sanitizeUserData(data: any): any {
    const sanitized: any = {};
    
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string') {
        sanitized[key] = this.sanitizeString(value);
      } else {
        sanitized[key] = value;
      }
    }
    
    return sanitized;
  }

  /**
   * Valide les données utilisateur avant soumission
   */
  static validateUserData(data: any, isEditing: boolean = false): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validation du nom et prénom
    if (!data.firstName || data.firstName.trim().length < 2) {
      errors.push('First name must be at least 2 characters long');
    }
    
    if (!data.lastName || data.lastName.trim().length < 2) {
      errors.push('Last name must be at least 2 characters long');
    }

    // Validation de l'email
    if (!data.email || !this.isValidEmail(data.email)) {
      errors.push('Please provide a valid email address');
    }

    // Validation du mot de passe (obligatoire pour création)
    if (!isEditing && !data.password) {
      errors.push('Password is required');
    }
    
    if (data.password && !this.isValidPassword(data.password).valid) {
      errors.push(this.isValidPassword(data.password).message);
    }

    // Validation du téléphone (optionnel mais doit être valide si fourni)
    if (data.phone && !this.isValidPhone(data.phone)) {
      errors.push('Please provide a valid phone number (e.g., +33123456789, 0123456789)');
    }

    // Validation de l'ID national (optionnel mais doit être valide si fourni)
    if (data.nationalId && !this.isValidNationalId(data.nationalId)) {
      errors.push('National ID must be 6-20 alphanumeric characters');
    }

    // Validation de la date de naissance
    if (data.dob) {
      const birthDate = new Date(data.dob);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 13 || age > 120) {
        errors.push('Please provide a valid date of birth (age must be between 13 and 120)');
      }
    }

    return { valid: errors.length === 0, errors };
  }
}