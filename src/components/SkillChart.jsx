import { useEffect, useRef } from "react";
import * as d3 from "d3";

const SkillChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    // Sample data
    const data = [
      { skill: "React", level: 85 },
      { skill: "JavaScript", level: 90 },
      { skill: "CSS", level: 80 },
      { skill: "Node.js", level: 75 },
    ];

    // Dimensions
    const width = 500;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 50, left: 50 };

    // Select SVG and set dimensions
    const svg = d3
      .select(chartRef.current)
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // Scales
    const x = d3
      .scaleBand()
      .domain(data.map((d) => d.skill))
      .range([0, width - margin.left - margin.right])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([0, 100])
      .range([height - margin.top - margin.bottom, 0]);

    // Axes
    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.top - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g").call(d3.axisLeft(y));

    // Bars
    svg
      .selectAll(".bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("x", (d) => x(d.skill))
      .attr("y", (d) => y(d.level))
      .attr("width", x.bandwidth())
      .attr("height", (d) => height - margin.top - margin.bottom - y(d.level))
      .attr("fill", "teal")
      .on("mouseover", function () {
        d3.select(this).attr("fill", "darkorange");
      })
      .on("mouseout", function () {
        d3.select(this).attr("fill", "teal");
      });
  }, []);

  return <svg ref={chartRef}></svg>;
};

export default SkillChart;
