FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --create-home camp && chown -R camp:camp /app
USER camp
ENV PORT=8000
EXPOSE 8000
CMD ["python", "serve.py"]
