FROM ghcr.io/project-osrm/osrm-backend:v5.27.1 AS build

WORKDIR /data

COPY osrm/profiles/ /opt/profiles/
COPY osrm/data/politecnico.osm.pbf /data/campus.osm.pbf

RUN osrm-extract -p /opt/profiles/foot.lua /data/campus.osm.pbf && \
    osrm-partition /data/campus.osrm && \
    osrm-customize /data/campus.osrm


FROM ghcr.io/project-osrm/osrm-backend:v5.27.1

COPY --from=build /data /data

EXPOSE 5000

CMD ["osrm-routed", "--algorithm", "mld", "/data/campus.osrm"]