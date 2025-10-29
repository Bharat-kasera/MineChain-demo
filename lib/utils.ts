export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function generateDONumber(): string {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `DO-${timestamp}-${random}`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getRoleName(role: string): string {
  const roleMap: { [key: string]: string } = {
    'truck_owner': 'Truck Owner',
    'transporter': 'Transporter',
    'mine_owner': 'Mine Owner'
  };
  return roleMap[role] || role;
}

