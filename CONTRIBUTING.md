# Contributing to CropCare

We welcome contributions from the community! Please read our contributing guidelines before submitting pull requests.

## Code of Conduct

Be respectful, inclusive, and constructive in all interactions.

## How to Contribute

### 1. Fork the Repository
```bash
git clone https://github.com/your-username/CropCare.git
cd CropCare
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes
- Write clean, readable code
- Add comments for complex logic
- Follow the existing code style
- Test your changes thoroughly

### 4. Commit Changes
```bash
git add .
git commit -m "feat: Add your feature description"
```

Use conventional commits:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `style:` for formatting
- `refactor:` for code refactoring
- `test:` for tests
- `chore:` for maintenance

### 5. Push to Your Fork
```bash
git push origin feature/your-feature-name
```

### 6. Submit a Pull Request
- Describe your changes clearly
- Reference related issues
- Include screenshots if applicable
- Wait for review and feedback

## Development Setup

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions.

## Testing

### Run Tests
```bash
# Backend tests
cd server && npm test

# Frontend tests
cd client && npm test
```

## Coding Standards

### JavaScript/React
- Use ES6+ features
- Use functional components in React
- Use hooks for state management
- Add PropTypes validation
- Write meaningful variable names

### Example:
```javascript
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Effect logic
  }, [dependency]);

  return (
    <div>
      {/* JSX here */}
    </div>
  );
};
```

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile`)
- Functions: camelCase (e.g., `getUserData`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_URL`)
- CSS classes: kebab-case (e.g., `user-profile`)

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Example:
```
feat(farmer-dashboard): Add AI chat feature

Implemented real-time AI chat for farmers to ask about crop diseases.
Added socket.io integration for live updates.

Closes #123
```

## Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update

## Related Issues
Closes #(issue number)

## Testing
Describe how you tested this change

## Checklist
- [ ] Code follows style guidelines
- [ ] I have performed a self-review
- [ ] Tested on desktop and mobile
- [ ] Added necessary comments
- [ ] Updated documentation
```

## Areas for Contribution

### High Priority
- [ ] Voice recording feature improvements
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app

### Medium Priority
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Export reports
- [ ] Social sharing

### Low Priority
- [ ] UI/UX improvements
- [ ] Performance optimization
- [ ] Documentation
- [ ] Tests

## Reporting Issues

### Bug Report
1. Search existing issues first
2. Provide clear description
3. Include steps to reproduce
4. Add screenshots if applicable
5. Mention your environment

### Feature Request
1. Use clear title
2. Describe the feature
3. Explain benefits
4. Provide examples/mockups

## Questions?

Open an issue with tag `question:` or email support@cropcare.com

## License

By contributing, you agree your code will be licensed under MIT License.
